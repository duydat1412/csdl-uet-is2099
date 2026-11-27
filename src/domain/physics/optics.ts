import {
  allFiniteNumbers,
  invalidPhysicsResult,
  OpticsInput,
  OpticsOutput,
  PHYSICS_CONSTANTS,
  PhysicsResult,
  PhysicsStep,
} from './types';

const SINE_TOLERANCE = 1e-12;
const PHASE_SNAP_TOLERANCE = 1e-12;
const TWO_PI = 2 * Math.PI;

export function solveOptics(input: OpticsInput): PhysicsResult<OpticsOutput> {
  if (input.model === 'snell') {
    const { n1, n2, incidentRad } = input;
    if (!allFiniteNumbers([n1, n2, incidentRad])) {
      return invalidPhysicsResult('non-finite', 'Chiết suất và góc tới phải là số hữu hạn.');
    }
    if (n1 < 1 || n2 < 1) {
      return invalidPhysicsResult('out-of-range', 'Chiết suất môi trường quang học phải thỏa $n \\ge 1$.');
    }
    if (incidentRad < 0 || incidentRad > Math.PI / 2) {
      return invalidPhysicsResult(
        'out-of-range',
        'Góc tới tính từ pháp tuyến phải nằm trong $[0, \\pi/2]$ rad ($0^\\circ$ đến $90^\\circ$).',
      );
    }

    const sinThetaT = (n1 / n2) * Math.sin(incidentRad);
    if (sinThetaT <= 1 + SINE_TOLERANCE) {
      const clamped = Math.min(1, Math.max(-1, sinThetaT));
      const refractedRad = Math.asin(clamped);
      const degI = ((incidentRad * 180) / Math.PI).toFixed(2);
      const degT = ((refractedRad * 180) / Math.PI).toFixed(2);
      const isTangent = Math.abs(clamped - 1) <= SINE_TOLERANCE;
      const steps: PhysicsStep[] = [
        {
          label: '1 · Định luật Snell (góc tính từ pháp tuyến)',
          markdownLatex: `$$n_1 \\sin\\theta_i = n_2 \\sin\\theta_t \\implies \\sin\\theta_t = \\frac{${n1}}{${n2}}\\sin(${degI}^\\circ) = ${clamped.toFixed(6)}$$`,
        },
        {
          label: '2 · Tia khúc xạ',
          markdownLatex: isTangent
            ? 'Tại góc tới giới hạn: tia khúc xạ đi sát mặt phân cách ($\\theta_t = \\pi/2 = 90^\\circ$).'
            : `Tia truyền sang môi trường 2 với $\\theta_t = ${refractedRad.toFixed(4)}\\,\\mathrm{rad} = ${degT}^\\circ$.`,
        },
      ];
      return {
        status: 'ok',
        result: { model: 'snell', regime: 'refracted', refractedRad },
        steps,
      };
    }

    const critDeg = ((Math.asin(n2 / n1) * 180) / Math.PI).toFixed(2);
    const steps: PhysicsStep[] = [
      {
        label: '1 · Kiểm tra điều kiện phản xạ toàn phần',
        markdownLatex: `$n_1 > n_2$ và $\\frac{n_1}{n_2}\\sin\\theta_i = ${sinThetaT.toFixed(4)} > 1$ (vượt góc giới hạn $\\theta_c = ${critDeg}^\\circ$).`,
      },
      {
        label: '2 · Kết luận',
        markdownLatex: 'Xảy ra **phản xạ toàn phần**, không tồn tại tia khúc xạ thực sang môi trường 2.',
      },
    ];
    return {
      status: 'ok',
      result: { model: 'snell', regime: 'total-internal-reflection', refractedRad: null },
      steps,
    };
  }

  if (input.model === 'young') {
    const { wavelengthM, distanceM, separationM, order } = input;
    if (!allFiniteNumbers([wavelengthM, distanceM, separationM, order])) {
      return invalidPhysicsResult('non-finite', 'Bước sóng, khoảng cách và bậc vân phải là số hữu hạn.');
    }
    if (wavelengthM <= 0 || distanceM <= 0 || separationM <= 0) {
      return invalidPhysicsResult('out-of-range', 'Các kích thước quang học $\\lambda, L, d$ phải dương.');
    }
    if (!Number.isInteger(order)) {
      return invalidPhysicsResult('out-of-range', 'Bậc vân sáng $m$ phải là số nguyên.');
    }

    const spacingM = (wavelengthM * distanceM) / separationM;
    const sinTheta = (order * wavelengthM) / separationM;
    const absSin = Math.abs(sinTheta);

    if (Math.abs(absSin - 1) <= SINE_TOLERANCE) {
      const steps: PhysicsStep[] = [
        {
          label: '1 · Kiểm tra giới hạn góc sin θ = mλ/d',
          markdownLatex: `$|\\sin\\theta| = \\left|\\frac{${order}\\lambda}{d}\\right| = 1 \\implies \\theta = \\pm 90^\\circ$.`,
        },
        {
          label: '2 · Kết luận tia bậc m',
          markdownLatex:
            'Tia vân sáng bậc này đi song song với màn chắn nên không cắt màn ở khoảng cách hữu hạn.',
        },
      ];
      return {
        status: 'ok',
        result: { model: 'young', spacingM, brightPositionM: null, regime: 'grazing' },
        steps,
      };
    }

    if (absSin > 1 + SINE_TOLERANCE) {
      const steps: PhysicsStep[] = [
        {
          label: '1 · Kiểm tra điều kiện tồn tại cực đại giao thoa',
          markdownLatex: `$\\left|\\frac{m\\lambda}{d}\\right| = ${absSin.toFixed(4)} > 1$ (vượt miền giá trị hàm $\\sin\\theta \\in [-1, 1]$).`,
        },
        {
          label: '2 · Kết luận',
          markdownLatex: `Bậc vân sáng $m = ${order}$ **không tồn tại** với cặp bước sóng $\\lambda$ và khoảng cách khe $d$ hiện tại.`,
        },
      ];
      return {
        status: 'ok',
        result: { model: 'young', spacingM, brightPositionM: null, regime: 'order-unavailable' },
        steps,
      };
    }

    const isSmallAngle = absSin <= 0.1;
    const brightPositionM = isSmallAngle
      ? order * spacingM
      : distanceM * Math.tan(Math.asin(sinTheta));
    const regime = isSmallAngle ? 'small-angle' : 'wide-angle';

    const steps: PhysicsStep[] = [
      {
        label: '1 · Khoảng vân tâm (gần đúng góc nhỏ d ≪ L, |mλ/d| ≪ 1)',
        markdownLatex: `$$i = \\frac{\\lambda L}{d} = ${(spacingM * 1e3).toFixed(4)}\\,\\mathrm{mm}$$`,
      },
      {
        label: isSmallAngle
          ? '2 · Vị trí vân sáng bậc m (trong miền góc nhỏ)'
          : '2 · Vị trí vân sáng bậc m (vượt miền góc nhỏ, dùng hình học chính xác L tan θ)',
        markdownLatex: isSmallAngle
          ? `$$y_m = m i = ${order} \\times ${(spacingM * 1e3).toFixed(4)} = ${(brightPositionM * 1e3).toFixed(4)}\\,\\mathrm{mm}$$`
          : `$|m\\lambda/d| = ${absSin.toFixed(4)} > 0.1$: công thức đều $mi$ không còn chính xác, tọa độ hình học là $y_m = L\\tan(\\arcsin(m\\lambda/d)) = ${(brightPositionM * 1e3).toFixed(4)}\\,\\mathrm{mm}$.`,
      },
    ];
    return {
      status: 'ok',
      result: { model: 'young', spacingM, brightPositionM, regime },
      steps,
    };
  }

  if (input.model === 'thin-film') {
    const { firstIndex, filmIndex, lastIndex, thicknessM, vacuumWavelengthM } = input;
    if (!allFiniteNumbers([firstIndex, filmIndex, lastIndex, thicknessM, vacuumWavelengthM])) {
      return invalidPhysicsResult('non-finite', 'Chiết suất, bề dày và bước sóng phải là số hữu hạn.');
    }
    if (firstIndex < 1 || filmIndex < 1 || lastIndex < 1) {
      return invalidPhysicsResult('out-of-range', 'Chiết suất các lớp phải thỏa $n \\ge 1$.');
    }
    if (thicknessM < 0 || vacuumWavelengthM <= 0) {
      return invalidPhysicsResult('out-of-range', 'Bề dày $t \\ge 0$ và bước sóng $\\lambda_0 > 0$.');
    }

    if (
      Math.abs(firstIndex - filmIndex) <= PHASE_SNAP_TOLERANCE ||
      Math.abs(filmIndex - lastIndex) <= PHASE_SNAP_TOLERANCE
    ) {
      const steps: PhysicsStep[] = [
        {
          label: '1 · Kiểm tra cặp mặt phản xạ',
          markdownLatex:
            'Có một mặt phân cách trùng chiết suất nên hệ số phản xạ tại mặt đó bằng 0.',
        },
        {
          label: '2 · Kết luận',
          markdownLatex:
            'Không có đủ hai tia phản xạ để giao thoa; hiệu pha và số lần đảo pha không xác định.',
        },
      ];
      return {
        status: 'ok',
        result: {
          model: 'thin-film',
          phaseRad: null,
          reflectionReversals: null,
          contrast: 'no-two-reflected-beams',
        },
        steps,
      };
    }

    const rev1 = filmIndex > firstIndex ? 1 : 0;
    const rev2 = lastIndex > filmIndex ? 1 : 0;
    const reflectionReversals = (rev1 + rev2) as 0 | 1 | 2;
    const opticalPathPhase = (4 * Math.PI * filmIndex * thicknessM) / vacuumWavelengthM;
    const rawPhase = opticalPathPhase + reflectionReversals * Math.PI;
    let phaseRad = ((rawPhase % TWO_PI) + TWO_PI) % TWO_PI;
    if (phaseRad <= PHASE_SNAP_TOLERANCE || TWO_PI - phaseRad <= PHASE_SNAP_TOLERANCE) {
      phaseRad = 0;
    }

    const steps: PhysicsStep[] = [
      {
        label: '1 · Đếm số lần đảo pha khi phản xạ',
        markdownLatex: `Mặt 1 ($${firstIndex}\\to${filmIndex}$): ${rev1 ? '$+\\pi$' : '0'}; Mặt 2 ($${filmIndex}\\to${lastIndex}$): ${rev2 ? '$+\\pi$' : '0'} $\\Rightarrow$ tổng **${reflectionReversals}** lần đảo pha.`,
      },
      {
        label: '2 · Tổng hiệu pha (tới vuông góc, modulo 2π)',
        markdownLatex: `$$\\Delta\\varphi = \\left(\\frac{4\\pi n_{\\text{màng}} t}{\\lambda_0} + ${reflectionReversals}\\pi\\right) \\bmod 2\\pi = ${phaseRad.toFixed(4)}\\,\\mathrm{rad}$$`,
      },
    ];
    return {
      status: 'ok',
      result: { model: 'thin-film', phaseRad, reflectionReversals, contrast: 'defined' },
      steps,
    };
  }

  if (input.model === 'single-slit') {
    const { wavelengthM, widthM, distanceM, order } = input;
    if (!allFiniteNumbers([wavelengthM, widthM, distanceM, order])) {
      return invalidPhysicsResult('non-finite', 'Bước sóng, bề rộng khe, khoảng cách và bậc phải là số hữu hạn.');
    }
    if (wavelengthM <= 0 || widthM <= 0 || distanceM <= 0) {
      return invalidPhysicsResult('out-of-range', 'Các kích thước $\\lambda, a, L$ phải dương.');
    }
    if (!Number.isInteger(order) || order < 1) {
      return invalidPhysicsResult(
        'out-of-range',
        'Bậc cực tiểu nhiễu xạ một khe phải là số nguyên dương ($m \\ge 1$, $m=0$ là cực đại giữa).',
      );
    }

    const sinTheta = (order * wavelengthM) / widthM;
    if (Math.abs(sinTheta - 1) <= SINE_TOLERANCE) {
      const steps: PhysicsStep[] = [
        {
          label: '1 · Điều kiện cực tiểu Fraunhofer',
          markdownLatex: `$\\sin\\theta = \\frac{m\\lambda}{a} = 1 \\implies \\theta = 90^\\circ$.`,
        },
        {
          label: '2 · Kết luận',
          markdownLatex: 'Vân tối đi tiếp tuyến song song màn chắn, không cắt màn ở khoảng cách hữu hạn.',
        },
      ];
      return {
        status: 'ok',
        result: { model: 'single-slit', positionM: null, regime: 'grazing' },
        steps,
      };
    }

    if (sinTheta > 1 + SINE_TOLERANCE) {
      const steps: PhysicsStep[] = [
        {
          label: '1 · Kiểm tra miền sin θ ≤ 1',
          markdownLatex: `$\\frac{m\\lambda}{a} = ${sinTheta.toFixed(4)} > 1$.`,
        },
        {
          label: '2 · Kết luận',
          markdownLatex: `Bậc tối $m=${order}$ không tồn tại với cặp $\\lambda, a$ hiện tại.`,
        },
      ];
      return {
        status: 'ok',
        result: { model: 'single-slit', positionM: null, regime: 'order-unavailable' },
        steps,
      };
    }

    const theta = Math.asin(sinTheta);
    const positionM = distanceM * Math.tan(theta);
    const steps: PhysicsStep[] = [
      {
        label: '1 · Điều kiện cực tiểu nhiễu xạ một khe (Fraunhofer)',
        markdownLatex: `$$a\\sin\\theta = m\\lambda \\implies \\sin\\theta = ${sinTheta.toFixed(6)}$$`,
      },
      {
        label: '2 · Tọa độ chính xác trên màn phẳng',
        markdownLatex: `$$y_m = L\\tan\\theta = ${(positionM * 1e3).toFixed(6)}\\,\\mathrm{mm}$$`,
      },
    ];
    return {
      status: 'ok',
      result: { model: 'single-slit', positionM, regime: 'finite' },
      steps,
    };
  }

  const { photonJ, workFunctionJ } = input;
  if (!allFiniteNumbers([photonJ, workFunctionJ])) {
    return invalidPhysicsResult('non-finite', 'Năng lượng photon và công thoát phải là số hữu hạn.');
  }
  if (photonJ < 0 || workFunctionJ <= 0) {
    return invalidPhysicsResult('out-of-range', 'Cần $E_{\\text{photon}} \\ge 0$ và công thoát $A > 0$.');
  }

  if (photonJ < workFunctionJ) {
    const steps: PhysicsStep[] = [
      {
        label: '1 · So sánh năng lượng photon với công thoát',
        markdownLatex: `$E_{\\text{photon}} = ${(photonJ / PHYSICS_CONSTANTS.e).toFixed(3)}\\,\\mathrm{eV} < A = ${(workFunctionJ / PHYSICS_CONSTANTS.e).toFixed(3)}\\,\\mathrm{eV}$.`,
      },
      {
        label: '2 · Kết luận',
        markdownLatex: 'Dưới ngưỡng quang điện: không có quang electron bứt ra khỏi kim loại.',
      },
    ];
    return {
      status: 'ok',
      result: { model: 'photoelectric', emits: false, maxKineticJ: null, stoppingVoltageV: null },
      steps,
    };
  }

  const maxKineticJ = photonJ - workFunctionJ;
  const stoppingVoltageV = maxKineticJ / PHYSICS_CONSTANTS.e;
  const steps: PhysicsStep[] = [
    {
      label: '1 · Phương trình Einstein cho hiệu ứng quang điện lý tưởng',
      markdownLatex: `$$K_{\\max} = hf - A = ${(maxKineticJ / PHYSICS_CONSTANTS.e).toFixed(4)}\\,\\mathrm{eV} = ${maxKineticJ.toExponential(4)}\\,\\mathrm{J}$$`,
    },
    {
      label: '2 · Hiệu điện thế hãm',
      markdownLatex: `$$V_h = \\frac{K_{\\max}}{e} = ${stoppingVoltageV.toFixed(4)}\\,\\mathrm{V}$$`,
    },
  ];
  return {
    status: 'ok',
    result: { model: 'photoelectric', emits: true, maxKineticJ, stoppingVoltageV },
    steps,
  };
}
