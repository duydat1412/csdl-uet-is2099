export type PhysicsKind =
  | 'physics-electrostatics'
  | 'physics-circuits'
  | 'physics-electromagnetism'
  | 'physics-optics';

export type PhysicsStep = Readonly<{
  label: string;
  markdownLatex: string;
}>;

export type PhysicsInvalidCode = 'non-finite' | 'out-of-range' | 'singular';

export type PhysicsResult<T> =
  | Readonly<{
      status: 'ok';
      result: T;
      steps: readonly PhysicsStep[];
    }>
  | Readonly<{
      status: 'invalid';
      code: PhysicsInvalidCode;
      message: string;
    }>;

const SPEED_OF_LIGHT_MS = 299792458;
const COULOMB_K_SI = 8.9875517923e9;
const ELEMENTARY_CHARGE_C = 1.602176634e-19;
const PLANCK_H_JS = 6.62607015e-34;
const VACUUM_PERMITTIVITY_SI = 1 / (4 * Math.PI * COULOMB_K_SI);
const VACUUM_PERMEABILITY_SI = 1 / (VACUUM_PERMITTIVITY_SI * SPEED_OF_LIGHT_MS * SPEED_OF_LIGHT_MS);

export const PHYSICS_CONSTANTS = Object.freeze({
  c: SPEED_OF_LIGHT_MS,
  k: COULOMB_K_SI,
  e: ELEMENTARY_CHARGE_C,
  h: PLANCK_H_JS,
  epsilon0: VACUUM_PERMITTIVITY_SI,
  mu0: VACUUM_PERMEABILITY_SI,
});

// ---------------------------------------------------------------------------
// 1. Electrostatics
// ---------------------------------------------------------------------------

export type PointChargeSpec = Readonly<{
  xM: number;
  yM: number;
  chargeC: number;
}>;

export type ElectrostaticsInput =
  | Readonly<{
      model: 'point-charges';
      xM: number;
      yM: number;
      charges: readonly PointChargeSpec[];
    }>
  | Readonly<{
      model: 'gauss-sphere';
      radiusM: number;
      enclosedChargeC: number;
      sphericalSymmetry: boolean;
    }>
  | Readonly<{
      model: 'dielectric';
      c0F: number;
      initialV: number;
      kappa: number;
      held: 'charge' | 'voltage';
    }>;

export type ElectrostaticsOutput =
  | Readonly<{
      model: 'point-charges';
      exVm: number;
      eyVm: number;
      potentialV: number;
    }>
  | Readonly<{
      model: 'gauss-sphere';
      fluxNm2PerC: number;
      radialFieldVm: number | null;
    }>
  | Readonly<{
      model: 'dielectric';
      capacitanceF: number;
      chargeC: number;
      voltageV: number;
      energyJ: number;
    }>;

// ---------------------------------------------------------------------------
// 2. Circuits
// ---------------------------------------------------------------------------

export type CircuitsInput =
  | Readonly<{
      model: 'two-mesh';
      leftOhm: number;
      rightOhm: number;
      sharedOhm: number;
      leftV: number;
      rightV: number;
    }>
  | Readonly<{
      model: 'rc';
      resistanceOhm: number;
      capacitanceF: number;
      sourceV: number;
      initialV: number;
      timeS: number;
    }>
  | Readonly<{
      model: 'rl';
      resistanceOhm: number;
      inductanceH: number;
      sourceV: number;
      initialA: number;
      timeS: number;
    }>
  | Readonly<{
      model: 'series-rlc';
      resistanceOhm: number;
      inductanceH: number;
      capacitanceF: number;
      frequencyHz: number;
      rmsV: number;
    }>;

export type CircuitsOutput =
  | Readonly<{
      model: 'two-mesh';
      leftA: number;
      rightA: number;
      sharedA: number;
      residualLeftV: number;
      residualRightV: number;
    }>
  | Readonly<{
      model: 'rc';
      tauS: number;
      voltageV: number;
      currentA: number;
    }>
  | Readonly<{
      model: 'rl';
      tauS: number;
      currentA: number;
      inductiveV: number;
    }>
  | Readonly<{
      model: 'series-rlc';
      omegaRadS: number;
      xLOhm: number;
      xCOhm: number;
      impedanceOhm: number;
      voltagePhaseRad: number;
      rmsA: number;
      powerW: number;
    }>;

// ---------------------------------------------------------------------------
// 3. Electromagnetism & EM Waves
// ---------------------------------------------------------------------------

export type ElectromagnetismInput =
  | Readonly<{
      model: 'lorentz';
      chargeC: number;
      massKg: number;
      vxMs: number;
      bzT: number;
    }>
  | Readonly<{
      model: 'long-wire';
      currentA: number;
      radiusM: number;
    }>
  | Readonly<{
      model: 'faraday';
      turns: number;
      initialFluxWb: number;
      finalFluxWb: number;
      durationS: number;
    }>
  | Readonly<{
      model: 'plane-wave';
      peakEVm: number;
    }>;

export type ElectromagnetismOutput =
  | Readonly<{
      model: 'lorentz';
      forceYN: number;
      trajectory: 'curved' | 'straight' | 'stationary';
      radiusM: number | null;
    }>
  | Readonly<{
      model: 'long-wire';
      azimuthalFieldT: number;
    }>
  | Readonly<{
      model: 'faraday';
      emfV: number;
    }>
  | Readonly<{
      model: 'plane-wave';
      peakBT: number;
      averageIntensityWm2: number;
    }>;

// ---------------------------------------------------------------------------
// 4. Optics & Photoelectric Effect
// ---------------------------------------------------------------------------

export type OpticsInput =
  | Readonly<{
      model: 'snell';
      n1: number;
      n2: number;
      incidentRad: number;
    }>
  | Readonly<{
      model: 'young';
      wavelengthM: number;
      distanceM: number;
      separationM: number;
      order: number;
    }>
  | Readonly<{
      model: 'thin-film';
      firstIndex: number;
      filmIndex: number;
      lastIndex: number;
      thicknessM: number;
      vacuumWavelengthM: number;
    }>
  | Readonly<{
      model: 'single-slit';
      wavelengthM: number;
      widthM: number;
      distanceM: number;
      order: number;
    }>
  | Readonly<{
      model: 'photoelectric';
      photonJ: number;
      workFunctionJ: number;
    }>;

export type OpticsOutput =
  | Readonly<{
      model: 'snell';
      regime: 'refracted' | 'total-internal-reflection';
      refractedRad: number | null;
    }>
  | Readonly<{
      model: 'young';
      spacingM: number;
      brightPositionM: number | null;
      regime: 'small-angle' | 'wide-angle' | 'grazing' | 'order-unavailable';
    }>
  | Readonly<{
      model: 'thin-film';
      phaseRad: number | null;
      reflectionReversals: 0 | 1 | 2 | null;
      contrast: 'defined' | 'no-two-reflected-beams';
    }>
  | Readonly<{
      model: 'single-slit';
      positionM: number | null;
      regime: 'finite' | 'grazing' | 'order-unavailable';
    }>
  | Readonly<{
      model: 'photoelectric';
      emits: boolean;
      maxKineticJ: number | null;
      stoppingVoltageV: number | null;
    }>;

// ---------------------------------------------------------------------------
// Presets & Shared Helpers
// ---------------------------------------------------------------------------

export type PhysicsPreset =
  | Readonly<{ kind: 'physics-electrostatics'; input: ElectrostaticsInput }>
  | Readonly<{ kind: 'physics-circuits'; input: CircuitsInput }>
  | Readonly<{ kind: 'physics-electromagnetism'; input: ElectromagnetismInput }>
  | Readonly<{ kind: 'physics-optics'; input: OpticsInput }>;

export function invalidPhysicsResult(
  code: PhysicsInvalidCode,
  message: string,
): PhysicsResult<never> {
  return { status: 'invalid', code, message };
}

export function allFiniteNumbers(values: readonly number[]): boolean {
  return values.every((v) => Number.isFinite(v));
}
