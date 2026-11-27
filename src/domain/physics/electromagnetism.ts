import {
  allFiniteNumbers,
  ElectromagnetismInput,
  ElectromagnetismOutput,
  invalidPhysicsResult,
  PHYSICS_CONSTANTS,
  PhysicsResult,
  PhysicsStep,
} from './types';

export function solveElectromagnetism(
  input: ElectromagnetismInput,
): PhysicsResult<ElectromagnetismOutput> {
  if (input.model === 'lorentz') {
    const { chargeC, massKg, vxMs, bzT } = input;
    if (!allFiniteNumbers([chargeC, massKg, vxMs, bzT])) {
      return invalidPhysicsResult('non-finite', 'Điện tích, khối lượng, vận tốc và cảm ứng từ phải là số hữu hạn.');
    }
    if (massKg <= 0) {
      return invalidPhysicsResult('out-of-range', 'Khối lượng hạt mang điện phải dương ($m > 0$).');
    }

    // v along +x, B along z => F = q (v_x i x B_z k) = -q v_x B_z j
    const forceYN = -chargeC * vxMs * bzT;
    let trajectory: 'curved' | 'straight' | 'stationary';
    let radiusM: number | null;

    if (vxMs === 0) {
      trajectory = 'stationary';
      radiusM = null;
    } else if (chargeC * bzT === 0) {
      trajectory = 'straight';
      radiusM = null;
    } else {
      trajectory = 'curved';
      radiusM = (massKg * Math.abs(vxMs)) / Math.abs(chargeC * bzT);
    }

    const steps: PhysicsStep[] = [
      {
        label: '1 · Lực Lorentz theo quy ước trục (+x, +y, +z)',
        markdownLatex: `$$\\vec{F} = q(\\vec{v} \\times \\vec{B}) \\implies F_y = -q v_x B_z = ${forceYN.toExponential(4)}\\,\\mathrm{N}$$`,
      },
      {
        label: '2 · Phân loại quỹ đạo và bán kính',
        markdownLatex:
          trajectory === 'curved' && radiusM !== null
            ? `Quỹ đạo tròn trong mặt phẳng $Oxy$: $R = \\frac{m |v_x|}{|q B_z|} = ${radiusM.toExponential(4)}\\,\\mathrm{m}$.`
            : trajectory === 'stationary'
              ? 'Vận tốc đầu $v_x = 0$: hạt đứng yên ($F_y = 0$, không xác định bán kính cong).'
              : '$q B_z = 0$ khi $v_x \\ne 0$: lực từ bằng 0, hạt chuyển động thẳng đều.',
      },
    ];

    return {
      status: 'ok',
      result: { model: 'lorentz', forceYN, trajectory, radiusM },
      steps,
    };
  }

  if (input.model === 'long-wire') {
    const { currentA, radiusM } = input;
    if (!allFiniteNumbers([currentA, radiusM])) {
      return invalidPhysicsResult('non-finite', 'Cường độ dòng điện và khoảng cách phải là số hữu hạn.');
    }
    if (radiusM <= 0) {
      return invalidPhysicsResult('out-of-range', 'Khoảng cách tới dây dẫn thẳng dài phải dương ($r > 0$).');
    }

    const azimuthalFieldT = (PHYSICS_CONSTANTS.mu0 * currentA) / (2 * Math.PI * radiusM);
    const steps: PhysicsStep[] = [
      {
        label: '1 · Định luật Ampère / Biot–Savart cho dây thẳng dài lý tưởng',
        markdownLatex: `$$B_\\varphi = \\frac{\\mu_0 I}{2\\pi r} = ${azimuthalFieldT.toExponential(4)}\\,\\mathrm{T}$$`,
      },
      {
        label: '2 · Quy tắc nắm tay phải',
        markdownLatex:
          currentA >= 0
            ? 'Dòng $I > 0$ cho chiều đường sức thuận quy tắc nắm tay phải quanh trục dây.'
            : 'Dòng $I < 0$ đổi ngược chiều đường sức phương vị $\\hat{\\varphi}$.',
      },
    ];

    return {
      status: 'ok',
      result: { model: 'long-wire', azimuthalFieldT },
      steps,
    };
  }

  if (input.model === 'faraday') {
    const { turns, initialFluxWb, finalFluxWb, durationS } = input;
    if (!allFiniteNumbers([turns, initialFluxWb, finalFluxWb, durationS])) {
      return invalidPhysicsResult('non-finite', 'Số vòng, từ thông và thời gian phải là số hữu hạn.');
    }
    if (!Number.isInteger(turns) || turns <= 0) {
      return invalidPhysicsResult('out-of-range', 'Số vòng dây $N$ phải là số nguyên dương ($N \\ge 1$).');
    }
    if (durationS <= 0) {
      return invalidPhysicsResult('out-of-range', 'Khoảng thời gian $\\Delta t$ phải dương ($\\Delta t > 0$).');
    }

    const deltaFlux = finalFluxWb - initialFluxWb;
    const emfV = (-turns * deltaFlux) / durationS;
    const steps: PhysicsStep[] = [
      {
        label: '1 · Độ biến thiên từ thông qua mỗi vòng (cùng pháp tuyến dương)',
        markdownLatex: `$$\\Delta \\Phi = \\Phi_2 - \\Phi_1 = ${deltaFlux.toExponential(4)}\\,\\mathrm{Wb}$$`,
      },
      {
        label: '2 · Định luật Faraday–Lenz có dấu',
        markdownLatex: `$$\\mathcal{E} = -N \\frac{\\Delta \\Phi}{\\Delta t} = ${emfV.toFixed(4)}\\,\\mathrm{V}$$`,
      },
    ];

    return {
      status: 'ok',
      result: { model: 'faraday', emfV },
      steps,
    };
  }

  const { peakEVm } = input;
  if (!allFiniteNumbers([peakEVm])) {
    return invalidPhysicsResult('non-finite', 'Biên độ điện trường $E_0$ phải là số hữu hạn.');
  }
  if (peakEVm < 0) {
    return invalidPhysicsResult('out-of-range', 'Biên độ điện trường $E_0$ không thể âm ($E_0 \\ge 0$).');
  }

  const peakBT = peakEVm / PHYSICS_CONSTANTS.c;
  const averageIntensityWm2 =
    0.5 * PHYSICS_CONSTANTS.epsilon0 * PHYSICS_CONSTANTS.c * peakEVm * peakEVm;

  if (!allFiniteNumbers([peakBT, averageIntensityWm2])) {
    return invalidPhysicsResult(
      'out-of-range',
      'Biên độ điện trường $E_0$ quá lớn làm cường độ trung bình vượt giới hạn biểu diễn số thực hữu hạn.',
    );
  }

  const steps: PhysicsStep[] = [
    {
      label: '1 · Biên độ cảm ứng từ trong chân không',
      markdownLatex: `$$B_0 = \\frac{E_0}{c} = ${peakBT.toExponential(4)}\\,\\mathrm{T}$$`,
    },
    {
      label: '2 · Cường độ trung bình (vectơ Poynting)',
      markdownLatex: `$$I = \\langle S \\rangle = \\frac{1}{2} \\varepsilon_0 c E_0^2 = ${averageIntensityWm2.toExponential(4)}\\,\\mathrm{W/m^2}$$`,
    },
  ];

  return {
    status: 'ok',
    result: { model: 'plane-wave', peakBT, averageIntensityWm2 },
    steps,
  };
}
