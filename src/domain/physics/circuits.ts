import {
  allFiniteNumbers,
  CircuitsInput,
  CircuitsOutput,
  invalidPhysicsResult,
  PhysicsResult,
  PhysicsStep,
} from './types';

function computeTransientValue(initial: number, steady: number, timeS: number, tauS: number): number {
  return steady + (initial - steady) * Math.exp(-timeS / tauS);
}

export function solveCircuits(input: CircuitsInput): PhysicsResult<CircuitsOutput> {
  if (input.model === 'two-mesh') {
    const { leftOhm, rightOhm, sharedOhm, leftV, rightV } = input;
    if (!allFiniteNumbers([leftOhm, rightOhm, sharedOhm, leftV, rightV])) {
      return invalidPhysicsResult('non-finite', 'Điện trở và suất điện động phải là số hữu hạn.');
    }
    if (leftOhm < 0 || rightOhm < 0 || sharedOhm < 0) {
      return invalidPhysicsResult('out-of-range', 'Giá trị điện trở không thể âm ($R \\ge 0$).');
    }
    const det = leftOhm * rightOhm + sharedOhm * (leftOhm + rightOhm);
    if (det <= 0) {
      return invalidPhysicsResult(
        'singular',
        'Định thức hệ KVL $\\Delta = R_L R_R + R_S(R_L + R_R) \\le 0$, mạch suy biến không giải duy nhất được dòng vòng.',
      );
    }

    const a11 = leftOhm + sharedOhm;
    const a22 = rightOhm + sharedOhm;
    const leftA = (leftV * a22 + rightV * sharedOhm) / det;
    const rightA = (a11 * rightV + sharedOhm * leftV) / det;
    const sharedA = leftA - rightA;

    const residualLeftV = a11 * leftA - sharedOhm * rightA - leftV;
    const residualRightV = -sharedOhm * leftA + a22 * rightA - rightV;

    const steps: PhysicsStep[] = [
      {
        label: '1 · Hệ phương trình vòng KVL (cùng chiều kim đồng hồ)',
        markdownLatex: `$$(${leftOhm}+${sharedOhm})I_1 - ${sharedOhm}I_2 = ${leftV}, \\qquad -${sharedOhm}I_1 + (${rightOhm}+${sharedOhm})I_2 = ${rightV}$$`,
      },
      {
        label: '2 · Nghiệm dòng vòng và nhánh chung',
        markdownLatex: `$I_1 = ${leftA.toFixed(4)}\\,\\mathrm{A}$, $I_2 = ${rightA.toFixed(4)}\\,\\mathrm{A}$, nhánh chung $I_{\\text{chung}} = I_1 - I_2 = ${sharedA.toFixed(4)}\\,\\mathrm{A}$.`,
      },
      {
        label: '3 · Kiểm tra số dư phương trình',
        markdownLatex: `$r_1 = ${residualLeftV.toExponential(2)}\\,\\mathrm{V}$, $r_2 = ${residualRightV.toExponential(2)}\\,\\mathrm{V}$.`,
      },
    ];

    return {
      status: 'ok',
      result: { model: 'two-mesh', leftA, rightA, sharedA, residualLeftV, residualRightV },
      steps,
    };
  }

  if (input.model === 'rc') {
    const { resistanceOhm, capacitanceF, sourceV, initialV, timeS } = input;
    if (!allFiniteNumbers([resistanceOhm, capacitanceF, sourceV, initialV, timeS])) {
      return invalidPhysicsResult('non-finite', 'Thông số mạch RC phải là số hữu hạn.');
    }
    if (resistanceOhm <= 0 || capacitanceF <= 0) {
      return invalidPhysicsResult('out-of-range', 'Mạch RC yêu cầu $R > 0$ và $C > 0$.');
    }
    if (timeS < 0) {
      return invalidPhysicsResult('out-of-range', 'Thời gian khảo sát $t$ phải không âm ($t \\ge 0$).');
    }

    const tauS = resistanceOhm * capacitanceF;
    const voltageV = computeTransientValue(initialV, sourceV, timeS, tauS);
    const currentA = (sourceV - voltageV) / resistanceOhm;

    const steps: PhysicsStep[] = [
      {
        label: '1 · Hằng số thời gian RC',
        markdownLatex: `$$\\tau = RC = ${tauS.toExponential(4)}\\,\\mathrm{s}$$`,
      },
      {
        label: '2 · Điện áp tụ theo trạng thái đầu và xác lập',
        markdownLatex: `$$v_C(t) = V_s + (V_0 - V_s)e^{-t/\\tau} = ${voltageV.toFixed(6)}\\,\\mathrm{V}$$`,
      },
      {
        label: '3 · Dòng điện tức thời qua điện trở',
        markdownLatex: `$i(t) = \\frac{V_s - v_C(t)}{R} = ${currentA.toExponential(4)}\\,\\mathrm{A}$.`,
      },
    ];

    return {
      status: 'ok',
      result: { model: 'rc', tauS, voltageV, currentA },
      steps,
    };
  }

  if (input.model === 'rl') {
    const { resistanceOhm, inductanceH, sourceV, initialA, timeS } = input;
    if (!allFiniteNumbers([resistanceOhm, inductanceH, sourceV, initialA, timeS])) {
      return invalidPhysicsResult('non-finite', 'Thông số mạch RL phải là số hữu hạn.');
    }
    if (resistanceOhm <= 0 || inductanceH <= 0) {
      return invalidPhysicsResult('out-of-range', 'Mạch RL yêu cầu $R > 0$ và $L > 0$.');
    }
    if (timeS < 0) {
      return invalidPhysicsResult('out-of-range', 'Thời gian khảo sát $t$ phải không âm ($t \\ge 0$).');
    }

    const tauS = inductanceH / resistanceOhm;
    const iFinal = sourceV / resistanceOhm;
    const currentA = computeTransientValue(initialA, iFinal, timeS, tauS);
    const inductiveV = sourceV - currentA * resistanceOhm;

    const steps: PhysicsStep[] = [
      {
        label: '1 · Hằng số thời gian RL',
        markdownLatex: `$$\\tau = \\frac{L}{R} = ${tauS.toExponential(4)}\\,\\mathrm{s}$$`,
      },
      {
        label: '2 · Dòng điện qua cuộn cảm',
        markdownLatex: `$$i(t) = \\frac{V_s}{R} + \\left(I_0 - \\frac{V_s}{R}\\right)e^{-t/\\tau} = ${currentA.toFixed(6)}\\,\\mathrm{A}$$`,
      },
      {
        label: '3 · Điện áp trên cuộn cảm',
        markdownLatex: `$v_L(t) = V_s - i(t)R = ${inductiveV.toFixed(4)}\\,\\mathrm{V}$.`,
      },
    ];

    return {
      status: 'ok',
      result: { model: 'rl', tauS, currentA, inductiveV },
      steps,
    };
  }

  const { resistanceOhm, inductanceH, capacitanceF, frequencyHz, rmsV } = input;
  if (!allFiniteNumbers([resistanceOhm, inductanceH, capacitanceF, frequencyHz, rmsV])) {
    return invalidPhysicsResult('non-finite', 'Thông số mạch RLC phải là số hữu hạn.');
  }
  if (resistanceOhm < 0 || inductanceH <= 0 || capacitanceF <= 0 || frequencyHz <= 0) {
    return invalidPhysicsResult(
      'out-of-range',
      'Mạch RLC yêu cầu $R \\ge 0$, $L > 0$, $C > 0$ và $f > 0$.',
    );
  }

  const omegaRadS = 2 * Math.PI * frequencyHz;
  const xLOhm = omegaRadS * inductanceH;
  const xCOhm = 1 / (omegaRadS * capacitanceF);
  const impedanceOhm = Math.hypot(resistanceOhm, xLOhm - xCOhm);
  const componentScale = Math.max(resistanceOhm, xLOhm, xCOhm);

  if (impedanceOhm <= componentScale * 1e-12) {
    return invalidPhysicsResult(
      'singular',
      'Tổng trở mạch RLC lý tưởng tiến tới 0 tại cộng hưởng ($R = 0, X_L \\approx X_C$), dòng điện biên độ kỳ dị.',
    );
  }

  const voltagePhaseRad = Math.atan2(xLOhm - xCOhm, resistanceOhm);
  const rmsA = rmsV / impedanceOhm;
  const powerW = rmsA * rmsA * resistanceOhm;

  const steps: PhysicsStep[] = [
    {
      label: '1 · Cảm kháng và dung kháng',
      markdownLatex: `$\\omega = 2\\pi f = ${omegaRadS.toFixed(3)}\\,\\mathrm{rad/s}$, $X_L = ${xLOhm.toFixed(3)}\\,\\Omega$, $X_C = ${xCOhm.toFixed(3)}\\,\\Omega$.`,
    },
    {
      label: '2 · Tổng trở và độ lệch pha (u so với i)',
      markdownLatex: `$Z = \\sqrt{R^2 + (X_L - X_C)^2} = ${impedanceOhm.toFixed(4)}\\,\\Omega$, $\\varphi = \\operatorname{atan2}(X_L - X_C, R) = ${voltagePhaseRad.toFixed(4)}\\,\\mathrm{rad}$.`,
    },
    {
      label: '3 · Dòng hiệu dụng và công suất trung bình',
      markdownLatex: `$I_{\\mathrm{rms}} = \\frac{V_{\\mathrm{rms}}}{Z} = ${rmsA.toFixed(4)}\\,\\mathrm{A}$, $P = I_{\\mathrm{rms}}^2 R = ${powerW.toFixed(3)}\\,\\mathrm{W}$.`,
    },
  ];

  return {
    status: 'ok',
    result: {
      model: 'series-rlc',
      omegaRadS,
      xLOhm,
      xCOhm,
      impedanceOhm,
      voltagePhaseRad,
      rmsA,
      powerW,
    },
    steps,
  };
}
