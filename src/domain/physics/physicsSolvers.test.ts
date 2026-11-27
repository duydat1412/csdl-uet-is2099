import { describe, expect, it } from 'vitest';
import { solveCircuits } from './circuits';
import { solveElectromagnetism } from './electromagnetism';
import { solveElectrostatics } from './electrostatics';
import { solveOptics } from './optics';
import { PHYSICS_CONSTANTS, PhysicsPreset, PhysicsResult } from './types';

describe('EPN1096 physics solver contracts', () => {
  it('defines common SI constants', () => {
    expect(PHYSICS_CONSTANTS.c).toBe(299792458);
    expect(PHYSICS_CONSTANTS.k).toBe(8.9875517923e9);
    expect(PHYSICS_CONSTANTS.e).toBe(1.602176634e-19);
    expect(PHYSICS_CONSTANTS.h).toBe(6.62607015e-34);
    expect(PHYSICS_CONSTANTS.epsilon0).toBeCloseTo(1 / (4 * Math.PI * PHYSICS_CONSTANTS.k), 20);
    expect(PHYSICS_CONSTANTS.mu0).toBeCloseTo(
      1 / (PHYSICS_CONSTANTS.epsilon0 * PHYSICS_CONSTANTS.c * PHYSICS_CONSTANTS.c),
      20,
    );

    const samplePreset: PhysicsPreset = {
      kind: 'physics-electrostatics',
      input: {
        model: 'point-charges',
        xM: 0,
        yM: 0,
        charges: [{ xM: 1, yM: 0, chargeC: 1e-9 }],
      },
    };
    const invalidSample: PhysicsResult<never> = {
      status: 'invalid',
      code: 'singular',
      message: 'test',
    };
    expect(samplePreset.kind).toBe('physics-electrostatics');
    expect(invalidSample.code).toBe('singular');
  });

  it('adds scalar potential when vector fields cancel', () => {
    const pointOut = solveElectrostatics({
      model: 'point-charges',
      xM: 0,
      yM: 0,
      charges: [
        { xM: -1, yM: 0, chargeC: 1e-9 },
        { xM: 1, yM: 0, chargeC: 1e-9 },
      ],
    });
    expect(pointOut.status).toBe('ok');
    if (pointOut.status === 'ok' && pointOut.result.model === 'point-charges') {
      expect(pointOut.result.exVm).toBeCloseTo(0, 8);
      expect(pointOut.result.eyVm).toBeCloseTo(0, 8);
      expect(pointOut.result.potentialV).toBeCloseTo(17.9751035846, 8);
    }

    const collocated = solveElectrostatics({
      model: 'point-charges',
      xM: 1,
      yM: 0,
      charges: [{ xM: 1, yM: 0, chargeC: 1e-9 }],
    });
    expect(collocated).toMatchObject({ status: 'invalid', code: 'singular' });

    const nineCharges = solveElectrostatics({
      model: 'point-charges',
      xM: 0,
      yM: 0,
      charges: Array.from({ length: 9 }, (_, i) => ({ xM: i + 1, yM: 0, chargeC: 1e-9 })),
    });
    expect(nineCharges).toMatchObject({ status: 'invalid', code: 'out-of-range' });

    const asymGauss = solveElectrostatics({
      model: 'gauss-sphere',
      radiusM: 0.5,
      enclosedChargeC: 2e-9,
      sphericalSymmetry: false,
    });
    expect(asymGauss.status).toBe('ok');
    if (asymGauss.status === 'ok' && asymGauss.result.model === 'gauss-sphere') {
      expect(asymGauss.result.fluxNm2PerC).toBeCloseTo(2e-9 / PHYSICS_CONSTANTS.epsilon0, 6);
      expect(asymGauss.result.radialFieldVm).toBeNull();
    }

    const symGauss = solveElectrostatics({
      model: 'gauss-sphere',
      radiusM: 1,
      enclosedChargeC: 1e-9,
      sphericalSymmetry: true,
    });
    expect(symGauss.status).toBe('ok');
    if (symGauss.status === 'ok' && symGauss.result.model === 'gauss-sphere') {
      expect(symGauss.result.radialFieldVm).toBeCloseTo(PHYSICS_CONSTANTS.k * 1e-9, 6);
    }

    const heldQ = solveElectrostatics({
      model: 'dielectric',
      c0F: 2e-6,
      initialV: 10,
      kappa: 3,
      held: 'charge',
    });
    expect(heldQ.status).toBe('ok');
    if (heldQ.status === 'ok' && heldQ.result.model === 'dielectric') {
      expect(heldQ.result.chargeC).toBeCloseTo(20e-6, 10);
      expect(heldQ.result.voltageV).toBeCloseTo(10 / 3, 10);
    }

    const heldV = solveElectrostatics({
      model: 'dielectric',
      c0F: 2e-6,
      initialV: 10,
      kappa: 3,
      held: 'voltage',
    });
    expect(heldV.status).toBe('ok');
    if (heldV.status === 'ok' && heldV.result.model === 'dielectric') {
      expect(heldV.result.chargeC).toBeCloseTo(60e-6, 10);
      expect(heldV.result.voltageV).toBeCloseTo(10, 10);
    }

    const badKappa = solveElectrostatics({
      model: 'dielectric',
      c0F: 2e-6,
      initialV: 10,
      kappa: 0.8,
      held: 'charge',
    });
    expect(badKappa).toMatchObject({ status: 'invalid', code: 'out-of-range' });
  });

  it('solves signed loop equations and RC/RLC boundaries', () => {
    const mesh = solveCircuits({
      model: 'two-mesh',
      leftOhm: 4,
      rightOhm: 4,
      sharedOhm: 2,
      leftV: 10,
      rightV: 2,
    });
    expect(mesh.status).toBe('ok');
    if (mesh.status === 'ok' && mesh.result.model === 'two-mesh') {
      expect([mesh.result.leftA, mesh.result.rightA, mesh.result.sharedA]).toEqual([2, 1, 1]);
      expect(Math.abs(mesh.result.residualLeftV)).toBeLessThan(1e-12);
      expect(Math.abs(mesh.result.residualRightV)).toBeLessThan(1e-12);
    }

    const flipped = solveCircuits({
      model: 'two-mesh',
      leftOhm: 4,
      rightOhm: 4,
      sharedOhm: 2,
      leftV: 10,
      rightV: -4,
    });
    expect(flipped.status).toBe('ok');
    if (flipped.status === 'ok' && flipped.result.model === 'two-mesh') {
      expect(flipped.result.leftA).toBeCloseTo(1.625, 12);
      expect(flipped.result.rightA).toBeCloseTo(-0.125, 12);
      expect(flipped.result.sharedA).toBeCloseTo(1.75, 12);
      expect(Math.abs(flipped.result.residualLeftV)).toBeLessThan(1e-12);
      expect(Math.abs(flipped.result.residualRightV)).toBeLessThan(1e-12);
    }

    const singularMesh = solveCircuits({
      model: 'two-mesh',
      leftOhm: 0,
      rightOhm: 4,
      sharedOhm: 0,
      leftV: 5,
      rightV: 2,
    });
    expect(singularMesh).toMatchObject({ status: 'invalid', code: 'singular' });

    const rc = solveCircuits({
      model: 'rc',
      resistanceOhm: 1000,
      capacitanceF: 1e-3,
      sourceV: 10,
      initialV: 0,
      timeS: 1,
    });
    expect(rc.status).toBe('ok');
    if (rc.status === 'ok' && rc.result.model === 'rc') {
      expect(rc.result.tauS).toBeCloseTo(1, 10);
      expect(rc.result.voltageV).toBeCloseTo(6.321205588, 8);
    }

    const rlc = solveCircuits({
      model: 'series-rlc',
      resistanceOhm: 10,
      inductanceH: 0.1,
      capacitanceF: 0.001,
      frequencyHz: 100 / (2 * Math.PI),
      rmsV: 20,
    });
    expect(rlc.status).toBe('ok');
    if (rlc.status === 'ok' && rlc.result.model === 'series-rlc') {
      expect(rlc.result.impedanceOhm).toBeCloseTo(10, 10);
      expect(rlc.result.rmsA).toBeCloseTo(2, 10);
      expect(rlc.result.powerW).toBeCloseTo(40, 10);
    }

    const singularRlc = solveCircuits({
      model: 'series-rlc',
      resistanceOhm: 0,
      inductanceH: 0.1,
      capacitanceF: 0.001,
      frequencyHz: 100 / (2 * Math.PI),
      rmsV: 20,
    });
    expect(singularRlc).toMatchObject({ status: 'invalid', code: 'singular' });

    const offResZeroR = solveCircuits({
      model: 'series-rlc',
      resistanceOhm: 0,
      inductanceH: 0.1,
      capacitanceF: 0.001,
      frequencyHz: 200 / (2 * Math.PI),
      rmsV: 20,
    });
    expect(offResZeroR.status).toBe('ok');
    if (offResZeroR.status === 'ok' && offResZeroR.result.model === 'series-rlc') {
      expect(offResZeroR.result.impedanceOhm).toBeCloseTo(15, 10);
      expect(offResZeroR.result.rmsA).toBeCloseTo(4 / 3, 10);
      expect(offResZeroR.result.powerW).toBeCloseTo(0, 10);
    }
  });

  it('retains Lorentz signs and finite zero-field motion', () => {
    const negCharge = solveElectromagnetism({
      model: 'lorentz',
      chargeC: -2e-6,
      massKg: 1e-3,
      vxMs: 3,
      bzT: 0.5,
    });
    expect(negCharge.status).toBe('ok');
    if (negCharge.status === 'ok' && negCharge.result.model === 'lorentz') {
      expect(negCharge.result.forceYN).toBeCloseTo(3e-6, 12);
      expect(negCharge.result.trajectory).toBe('curved');
      expect(negCharge.result.radiusM).toBeGreaterThan(0);
    }

    const posCharge = solveElectromagnetism({
      model: 'lorentz',
      chargeC: 2e-6,
      massKg: 1e-3,
      vxMs: 3,
      bzT: 0.5,
    });
    expect(posCharge.status).toBe('ok');
    if (posCharge.status === 'ok' && posCharge.result.model === 'lorentz') {
      expect(posCharge.result.forceYN).toBeCloseTo(-3e-6, 12);
    }

    const zeroB = solveElectromagnetism({
      model: 'lorentz',
      chargeC: 2e-6,
      massKg: 1e-3,
      vxMs: 3,
      bzT: 0,
    });
    expect(zeroB.status).toBe('ok');
    if (zeroB.status === 'ok' && zeroB.result.model === 'lorentz') {
      expect(zeroB.result.trajectory).toBe('straight');
      expect(zeroB.result.radiusM).toBeNull();
    }

    const stationary = solveElectromagnetism({
      model: 'lorentz',
      chargeC: 2e-6,
      massKg: 1e-3,
      vxMs: 0,
      bzT: 0.5,
    });
    expect(stationary.status).toBe('ok');
    if (stationary.status === 'ok' && stationary.result.model === 'lorentz') {
      expect(stationary.result.trajectory).toBe('stationary');
      expect(stationary.result.radiusM).toBeNull();
    }

    const faraday = solveElectromagnetism({
      model: 'faraday',
      turns: 10,
      initialFluxWb: 0.02,
      finalFluxWb: 0.05,
      durationS: 0.1,
    });
    expect(faraday.status).toBe('ok');
    if (faraday.status === 'ok' && faraday.result.model === 'faraday') {
      expect(faraday.result.emfV).toBeCloseTo(-3, 10);
    }

    const wave = solveElectromagnetism({
      model: 'plane-wave',
      peakEVm: PHYSICS_CONSTANTS.c,
    });
    expect(wave.status).toBe('ok');
    if (wave.status === 'ok' && wave.result.model === 'plane-wave') {
      expect(wave.result.peakBT).toBeCloseTo(1, 10);
      expect(wave.result.averageIntensityWm2).toBeCloseTo(
        0.5 * PHYSICS_CONSTANTS.epsilon0 * PHYSICS_CONSTANTS.c * PHYSICS_CONSTANTS.c ** 2,
        2,
      );
    }
  });

  it('distinguishes refraction, diffraction and photon thresholds', () => {
    const critSnell = solveOptics({
      model: 'snell',
      n1: 1.5,
      n2: 1,
      incidentRad: Math.asin(1 / 1.5),
    });
    expect(critSnell.status).toBe('ok');
    if (critSnell.status === 'ok' && critSnell.result.model === 'snell') {
      expect(critSnell.result.regime).toBe('refracted');
      expect(critSnell.result.refractedRad).toBeCloseTo(Math.PI / 2, 10);
    }

    const tirSnell = solveOptics({
      model: 'snell',
      n1: 1.5,
      n2: 1,
      incidentRad: (50 * Math.PI) / 180,
    });
    expect(tirSnell.status).toBe('ok');
    if (tirSnell.status === 'ok' && tirSnell.result.model === 'snell') {
      expect(tirSnell.result.regime).toBe('total-internal-reflection');
      expect(tirSnell.result.refractedRad).toBeNull();
    }

    const young = solveOptics({
      model: 'young',
      wavelengthM: 600e-9,
      distanceM: 2,
      separationM: 0.5e-3,
      order: 1,
    });
    expect(young.status).toBe('ok');
    if (young.status === 'ok' && young.result.model === 'young') {
      expect(young.result.spacingM).toBeCloseTo(0.0024, 10);
    }

    const slit = solveOptics({
      model: 'single-slit',
      wavelengthM: 400e-9,
      widthM: 0.2e-3,
      distanceM: 2,
      order: 1,
    });
    expect(slit.status).toBe('ok');
    if (slit.status === 'ok' && slit.result.model === 'single-slit') {
      expect(slit.result.regime).toBe('finite');
      expect(slit.result.positionM).toBeCloseTo(0.004000008, 8);
    }

    const grazingSlit = solveOptics({
      model: 'single-slit',
      wavelengthM: 500e-9,
      widthM: 500e-9,
      distanceM: 2,
      order: 1,
    });
    expect(grazingSlit.status).toBe('ok');
    if (grazingSlit.status === 'ok' && grazingSlit.result.model === 'single-slit') {
      expect(grazingSlit.result).toMatchObject({ positionM: null, regime: 'grazing' });
    }

    const unavailableSlit = solveOptics({
      model: 'single-slit',
      wavelengthM: 600e-9,
      widthM: 500e-9,
      distanceM: 2,
      order: 1,
    });
    expect(unavailableSlit.status).toBe('ok');
    if (unavailableSlit.status === 'ok' && unavailableSlit.result.model === 'single-slit') {
      expect(unavailableSlit.result).toMatchObject({ positionM: null, regime: 'order-unavailable' });
    }

    const zeroOrderSlit = solveOptics({
      model: 'single-slit',
      wavelengthM: 400e-9,
      widthM: 0.2e-3,
      distanceM: 2,
      order: 0,
    });
    expect(zeroOrderSlit).toMatchObject({ status: 'invalid', code: 'out-of-range' });

    const film = solveOptics({
      model: 'thin-film',
      firstIndex: 1,
      filmIndex: 1.5,
      lastIndex: 1,
      thicknessM: 100e-9,
      vacuumWavelengthM: 600e-9,
    });
    expect(film.status).toBe('ok');
    if (film.status === 'ok' && film.result.model === 'thin-film') {
      expect(film.result.reflectionReversals).toBe(1);
      expect(film.result.phaseRad).toBe(0);
      expect(film.result.contrast).toBe('defined');
    }

    const filmNearEnd = solveOptics({
      model: 'thin-film',
      firstIndex: 1,
      filmIndex: 1.5,
      lastIndex: 1,
      thicknessM: 100e-9 - 1e-22,
      vacuumWavelengthM: 600e-9,
    });
    expect(filmNearEnd.status).toBe('ok');
    if (filmNearEnd.status === 'ok' && filmNearEnd.result.model === 'thin-film') {
      expect(filmNearEnd.result.phaseRad).toBe(0);
    }

    const matchedFilm = solveOptics({
      model: 'thin-film',
      firstIndex: 1.5,
      filmIndex: 1.5,
      lastIndex: 1.33,
      thicknessM: 100e-9,
      vacuumWavelengthM: 600e-9,
    });
    expect(matchedFilm.status).toBe('ok');
    if (matchedFilm.status === 'ok' && matchedFilm.result.model === 'thin-film') {
      expect(matchedFilm.result.contrast).toBe('no-two-reflected-beams');
      expect(matchedFilm.result.phaseRad).toBeNull();
      expect(matchedFilm.result.reflectionReversals).toBeNull();
    }

    const belowThreshold = solveOptics({
      model: 'photoelectric',
      photonJ: 2 * PHYSICS_CONSTANTS.e,
      workFunctionJ: 3 * PHYSICS_CONSTANTS.e,
    });
    expect(belowThreshold.status).toBe('ok');
    if (belowThreshold.status === 'ok' && belowThreshold.result.model === 'photoelectric') {
      expect(belowThreshold.result).toMatchObject({
        emits: false,
        maxKineticJ: null,
        stoppingVoltageV: null,
      });
    }

    const atThreshold = solveOptics({
      model: 'photoelectric',
      photonJ: 3 * PHYSICS_CONSTANTS.e,
      workFunctionJ: 3 * PHYSICS_CONSTANTS.e,
    });
    expect(atThreshold.status).toBe('ok');
    if (atThreshold.status === 'ok' && atThreshold.result.model === 'photoelectric') {
      expect(atThreshold.result).toMatchObject({
        emits: true,
        maxKineticJ: 0,
        stoppingVoltageV: 0,
      });
    }
  });

  it('guards Young regimes and plane-wave numeric overflow cleanly', () => {
    const youngSmall = solveOptics({
      model: 'young',
      wavelengthM: 600e-9,
      distanceM: 2,
      separationM: 0.5e-3,
      order: 2,
    });
    expect(youngSmall.status).toBe('ok');
    if (youngSmall.status === 'ok' && youngSmall.result.model === 'young') {
      expect(youngSmall.result).toMatchObject({
        regime: 'small-angle',
        spacingM: 0.0024,
        brightPositionM: 0.0048,
      });
    }

    const youngWide = solveOptics({
      model: 'young',
      wavelengthM: 600e-9,
      distanceM: 2,
      separationM: 0.5e-3,
      order: 200,
    });
    expect(youngWide.status).toBe('ok');
    if (youngWide.status === 'ok' && youngWide.result.model === 'young') {
      expect(youngWide.result.regime).toBe('wide-angle');
      expect(youngWide.result.brightPositionM).toBeCloseTo(2 * Math.tan(Math.asin(0.24)), 8);
    }

    const youngGrazing = solveOptics({
      model: 'young',
      wavelengthM: 500e-9,
      distanceM: 2,
      separationM: 1000e-9,
      order: 2,
    });
    expect(youngGrazing.status).toBe('ok');
    if (youngGrazing.status === 'ok' && youngGrazing.result.model === 'young') {
      expect(youngGrazing.result.regime).toBe('grazing');
      expect(youngGrazing.result.brightPositionM).toBeNull();
    }

    const youngUnavailable = solveOptics({
      model: 'young',
      wavelengthM: 600e-9,
      distanceM: 2,
      separationM: 0.5e-3,
      order: 1000,
    });
    expect(youngUnavailable.status).toBe('ok');
    if (youngUnavailable.status === 'ok' && youngUnavailable.result.model === 'young') {
      expect(youngUnavailable.result.regime).toBe('order-unavailable');
      expect(youngUnavailable.result.brightPositionM).toBeNull();
    }

    const overflowWave = solveElectromagnetism({
      model: 'plane-wave',
      peakEVm: 1e200,
    });
    expect(overflowWave).toMatchObject({ status: 'invalid', code: 'out-of-range' });

    const normalWave = solveElectromagnetism({
      model: 'plane-wave',
      peakEVm: 300,
    });
    expect(normalWave.status).toBe('ok');
    if (normalWave.status === 'ok' && normalWave.result.model === 'plane-wave') {
      expect(Number.isFinite(normalWave.result.averageIntensityWm2)).toBe(true);
    }
  });
});
