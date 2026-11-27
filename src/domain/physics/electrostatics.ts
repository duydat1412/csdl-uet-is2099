import {
  allFiniteNumbers,
  ElectrostaticsInput,
  ElectrostaticsOutput,
  invalidPhysicsResult,
  PHYSICS_CONSTANTS,
  PhysicsResult,
  PhysicsStep,
} from './types';

const MAX_POINT_CHARGES = 8;

function formatSignedNumber(value: number, digits = 4): string {
  if (Math.abs(value) < 1e-12) return '0';
  return Number.isInteger(value) ? String(value) : value.toPrecision(digits);
}

export function solveElectrostatics(
  input: ElectrostaticsInput,
): PhysicsResult<ElectrostaticsOutput> {
  if (input.model === 'point-charges') {
    const nums = [
      input.xM,
      input.yM,
      ...input.charges.flatMap((c) => [c.xM, c.yM, c.chargeC]),
    ];
    if (!allFiniteNumbers(nums)) {
      return invalidPhysicsResult('non-finite', 'Tọa độ và điện tích phải là số hữu hạn.');
    }
    if (input.charges.length > MAX_POINT_CHARGES) {
      return invalidPhysicsResult(
        'out-of-range',
        `Phòng lab giới hạn tối đa ${MAX_POINT_CHARGES} điện tích điểm để giữ bố cục trực quan.`,
      );
    }

    let exVm = 0;
    let eyVm = 0;
    let potentialV = 0;

    for (const q of input.charges) {
      const dx = input.xM - q.xM;
      const dy = input.yM - q.yM;
      const r2 = dx * dx + dy * dy;
      if (r2 === 0) {
        if (q.chargeC !== 0) {
          return invalidPhysicsResult(
            'singular',
            'Điểm khảo sát trùng với một điện tích điểm khác 0 ($r = 0$), điện trường và điện thế kỳ dị.',
          );
        }
        continue;
      }
      const r = Math.sqrt(r2);
      const r3 = r2 * r;
      const kq = PHYSICS_CONSTANTS.k * q.chargeC;
      exVm += (kq * dx) / r3;
      eyVm += (kq * dy) / r3;
      potentialV += kq / r;
    }

    const steps: PhysicsStep[] = [
      {
        label: '1 · Nguyên lý chồng chất',
        markdownLatex:
          '$$\\vec{E} = \\sum_i \\frac{k q_i (\\vec{r} - \\vec{r}_i)}{|\\vec{r} - \\vec{r}_i|^3}, \\qquad V = \\sum_i \\frac{k q_i}{|\\vec{r} - \\vec{r}_i|}$$',
      },
      {
        label: '2 · Thành phần vectơ & vô hướng',
        markdownLatex: `Tại $(${formatSignedNumber(input.xM)}, ${formatSignedNumber(input.yM)})\\,\\mathrm{m}$: $E_x = ${exVm.toFixed(4)}\\,\\mathrm{V/m}$, $E_y = ${eyVm.toFixed(4)}\\,\\mathrm{V/m}$.`,
      },
      {
        label: '3 · Kết luận',
        markdownLatex: `Tổng điện thế $V = ${potentialV.toFixed(6)}\\,\\mathrm{V}$ (mốc $V(\\infty)=0$).`,
      },
    ];

    return {
      status: 'ok',
      result: { model: 'point-charges', exVm, eyVm, potentialV },
      steps,
    };
  }

  if (input.model === 'gauss-sphere') {
    if (!allFiniteNumbers([input.radiusM, input.enclosedChargeC])) {
      return invalidPhysicsResult('non-finite', 'Bán kính và điện tích bao kín phải là số hữu hạn.');
    }
    if (input.radiusM <= 0) {
      return invalidPhysicsResult('out-of-range', 'Bán kính mặt cầu Gauss phải dương ($r > 0$).');
    }

    const fluxNm2PerC = input.enclosedChargeC / PHYSICS_CONSTANTS.epsilon0;
    const radialFieldVm = input.sphericalSymmetry
      ? (PHYSICS_CONSTANTS.k * input.enclosedChargeC) / (input.radiusM * input.radiusM)
      : null;

    const steps: PhysicsStep[] = [
      {
        label: '1 · Định luật Gauss cho mặt cầu kín',
        markdownLatex: `$$\\Phi_E = \\frac{Q_{\\text{trong}}}{\\varepsilon_0} = ${fluxNm2PerC.toExponential(4)}\\,\\mathrm{N\\cdot m^2/C}$$`,
      },
      {
        label: '2 · Suy ra cường độ điện trường tại điểm',
        markdownLatex: input.sphericalSymmetry
          ? `Có đối xứng cầu: $E_r = \\frac{k Q_{\\text{trong}}}{r^2} = ${radialFieldVm?.toExponential(4)}\\,\\mathrm{V/m}$.`
          : 'Không có đối xứng cầu: thông lượng tổng $\\Phi_E$ vẫn xác định, nhưng không rút được $E(r)$ tại từng điểm từ $Q_{\\text{trong}}$ duy nhất.',
      },
    ];

    return {
      status: 'ok',
      result: { model: 'gauss-sphere', fluxNm2PerC, radialFieldVm },
      steps,
    };
  }

  if (!allFiniteNumbers([input.c0F, input.initialV, input.kappa])) {
    return invalidPhysicsResult('non-finite', 'Thông số tụ điện phải là số hữu hạn.');
  }
  if (input.c0F <= 0) {
    return invalidPhysicsResult('out-of-range', 'Điện dung ban đầu phải dương ($C_0 > 0$).');
  }
  if (input.kappa < 1) {
    return invalidPhysicsResult(
      'out-of-range',
      'Hằng số điện môi tuyến tính trong mô hình lý tưởng phải thỏa $\\kappa \\ge 1$.',
    );
  }

  const capacitanceF = input.kappa * input.c0F;
  const q0 = input.c0F * input.initialV;
  const chargeC = input.held === 'charge' ? q0 : capacitanceF * input.initialV;
  const voltageV = input.held === 'charge' ? input.initialV / input.kappa : input.initialV;
  const energyJ =
    input.held === 'charge'
      ? (0.5 * chargeC * chargeC) / capacitanceF
      : 0.5 * capacitanceF * voltageV * voltageV;

  const steps: PhysicsStep[] = [
    {
      label: '1 · Điện dung sau khi lấp kín điện môi',
      markdownLatex: `$$C = \\kappa C_0 = ${formatSignedNumber(input.kappa)} \\times ${input.c0F.toExponential(3)} = ${capacitanceF.toExponential(3)}\\,\\mathrm{F}$$`,
    },
    {
      label:
        input.held === 'charge'
          ? '2 · Giữ nguyên điện tích Q (ngắt nguồn)'
          : '2 · Giữ nguyên hiệu điện thế V (nối nguồn)',
      markdownLatex:
        input.held === 'charge'
          ? `$Q = C_0 V_0 = ${chargeC.toExponential(3)}\\,\\mathrm{C}$, $V = V_0 / \\kappa = ${voltageV.toFixed(4)}\\,\\mathrm{V}$.`
          : `$V = V_0 = ${voltageV.toFixed(4)}\\,\\mathrm{V}$, $Q = C V = ${chargeC.toExponential(3)}\\,\\mathrm{C}$.`,
    },
    {
      label: '3 · Năng lượng tĩnh điện',
      markdownLatex:
        input.held === 'charge'
          ? `$W = \\frac{Q^2}{2C} = \\frac{W_0}{\\kappa} = ${energyJ.toExponential(4)}\\,\\mathrm{J}$ (giảm $\\kappa$ lần).`
          : `$W = \\frac{1}{2} C V^2 = \\kappa W_0 = ${energyJ.toExponential(4)}\\,\\mathrm{J}$ (tăng $\\kappa$ lần).`,
    },
  ];

  return {
    status: 'ok',
    result: { model: 'dielectric', capacitanceF, chargeC, voltageV, energyJ },
    steps,
  };
}
