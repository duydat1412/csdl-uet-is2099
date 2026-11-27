import { PHYSICS_CONSTANTS, PhysicsPreset } from '../../domain/physics/types';

export const EPN_FIELD_SYMMETRY: Extract<PhysicsPreset, { kind: 'physics-electrostatics' }> = {
  kind: 'physics-electrostatics',
  input: {
    model: 'point-charges',
    xM: 0,
    yM: 0,
    charges: [
      { xM: -1, yM: 0, chargeC: 1e-9 },
      { xM: 1, yM: 0, chargeC: 1e-9 },
    ],
  },
};

export const EPN_GAUSS_SPHERE: Extract<PhysicsPreset, { kind: 'physics-electrostatics' }> = {
  kind: 'physics-electrostatics',
  input: {
    model: 'gauss-sphere',
    radiusM: 0.5,
    enclosedChargeC: 2e-9,
    sphericalSymmetry: true,
  },
};

export const EPN_DIELECTRIC_CHARGE: Extract<PhysicsPreset, { kind: 'physics-electrostatics' }> = {
  kind: 'physics-electrostatics',
  input: {
    model: 'dielectric',
    c0F: 2e-6,
    initialV: 10,
    kappa: 3,
    held: 'charge',
  },
};

export const EPN_DIELECTRIC_VOLTAGE: Extract<PhysicsPreset, { kind: 'physics-electrostatics' }> = {
  kind: 'physics-electrostatics',
  input: {
    model: 'dielectric',
    c0F: 2e-6,
    initialV: 10,
    kappa: 3,
    held: 'voltage',
  },
};

export const EPN_TWO_MESH: Extract<PhysicsPreset, { kind: 'physics-circuits' }> = {
  kind: 'physics-circuits',
  input: {
    model: 'two-mesh',
    leftOhm: 4,
    rightOhm: 4,
    sharedOhm: 2,
    leftV: 10,
    rightV: 2,
  },
};

export const EPN_TWO_MESH_PRACTICE: Extract<PhysicsPreset, { kind: 'physics-circuits' }> = {
  kind: 'physics-circuits',
  input: {
    model: 'two-mesh',
    leftOhm: 4,
    rightOhm: 4,
    sharedOhm: 2,
    leftV: 10,
    rightV: -4,
  },
};

export const EPN_RC_CHARGE: Extract<PhysicsPreset, { kind: 'physics-circuits' }> = {
  kind: 'physics-circuits',
  input: {
    model: 'rc',
    resistanceOhm: 1000,
    capacitanceF: 1e-3,
    sourceV: 10,
    initialV: 0,
    timeS: 1,
  },
};

export const EPN_RC_DISCHARGE: Extract<PhysicsPreset, { kind: 'physics-circuits' }> = {
  kind: 'physics-circuits',
  input: {
    model: 'rc',
    resistanceOhm: 1000,
    capacitanceF: 1e-3,
    sourceV: 0,
    initialV: 10,
    timeS: 1,
  },
};

export const EPN_RL_TRANSIENT: Extract<PhysicsPreset, { kind: 'physics-circuits' }> = {
  kind: 'physics-circuits',
  input: {
    model: 'rl',
    resistanceOhm: 10,
    inductanceH: 0.5,
    sourceV: 20,
    initialA: 0,
    timeS: 0.05,
  },
};

export const EPN_RLC_NONRES: Extract<PhysicsPreset, { kind: 'physics-circuits' }> = {
  kind: 'physics-circuits',
  input: {
    model: 'series-rlc',
    resistanceOhm: 30,
    inductanceH: 0.6,
    capacitanceF: 0.0005,
    frequencyHz: 100 / (2 * Math.PI),
    rmsV: 20,
  },
};

export const EPN_RLC_RESONANCE: Extract<PhysicsPreset, { kind: 'physics-circuits' }> = {
  kind: 'physics-circuits',
  input: {
    model: 'series-rlc',
    resistanceOhm: 10,
    inductanceH: 0.1,
    capacitanceF: 0.001,
    frequencyHz: 100 / (2 * Math.PI),
    rmsV: 20,
  },
};

export const EPN_LORENTZ: Extract<PhysicsPreset, { kind: 'physics-electromagnetism' }> = {
  kind: 'physics-electromagnetism',
  input: {
    model: 'lorentz',
    chargeC: -2e-6,
    massKg: 1e-3,
    vxMs: 3,
    bzT: 0.5,
  },
};

export const EPN_LONG_WIRE: Extract<PhysicsPreset, { kind: 'physics-electromagnetism' }> = {
  kind: 'physics-electromagnetism',
  input: {
    model: 'long-wire',
    currentA: 5,
    radiusM: 0.1,
  },
};

export const EPN_FARADAY: Extract<PhysicsPreset, { kind: 'physics-electromagnetism' }> = {
  kind: 'physics-electromagnetism',
  input: {
    model: 'faraday',
    turns: 10,
    initialFluxWb: 0.02,
    finalFluxWb: 0.05,
    durationS: 0.1,
  },
};

export const EPN_PLANE_WAVE: Extract<PhysicsPreset, { kind: 'physics-electromagnetism' }> = {
  kind: 'physics-electromagnetism',
  input: {
    model: 'plane-wave',
    peakEVm: 300,
  },
};

export const EPN_SNELL_REFRACT: Extract<PhysicsPreset, { kind: 'physics-optics' }> = {
  kind: 'physics-optics',
  input: {
    model: 'snell',
    n1: 1,
    n2: 1.5,
    incidentRad: (30 * Math.PI) / 180,
  },
};

export const EPN_SNELL_TIR: Extract<PhysicsPreset, { kind: 'physics-optics' }> = {
  kind: 'physics-optics',
  input: {
    model: 'snell',
    n1: 1.5,
    n2: 1,
    incidentRad: (50 * Math.PI) / 180,
  },
};

export const EPN_YOUNG: Extract<PhysicsPreset, { kind: 'physics-optics' }> = {
  kind: 'physics-optics',
  input: {
    model: 'young',
    wavelengthM: 600e-9,
    distanceM: 2,
    separationM: 0.5e-3,
    order: 1,
  },
};

export const EPN_THIN_FILM: Extract<PhysicsPreset, { kind: 'physics-optics' }> = {
  kind: 'physics-optics',
  input: {
    model: 'thin-film',
    firstIndex: 1,
    filmIndex: 1.5,
    lastIndex: 1,
    thicknessM: 100e-9,
    vacuumWavelengthM: 600e-9,
  },
};

export const EPN_DIFFRACTION: Extract<PhysicsPreset, { kind: 'physics-optics' }> = {
  kind: 'physics-optics',
  input: {
    model: 'single-slit',
    wavelengthM: 400e-9,
    widthM: 0.2e-3,
    distanceM: 2,
    order: 1,
  },
};

export const EPN_PHOTOELECTRIC_UNDER: Extract<PhysicsPreset, { kind: 'physics-optics' }> = {
  kind: 'physics-optics',
  input: {
    model: 'photoelectric',
    photonJ: 2 * PHYSICS_CONSTANTS.e,
    workFunctionJ: 3 * PHYSICS_CONSTANTS.e,
  },
};

export const EPN_PHOTOELECTRIC_ABOVE: Extract<PhysicsPreset, { kind: 'physics-optics' }> = {
  kind: 'physics-optics',
  input: {
    model: 'photoelectric',
    photonJ: 5 * PHYSICS_CONSTANTS.e,
    workFunctionJ: 3 * PHYSICS_CONSTANTS.e,
  },
};
