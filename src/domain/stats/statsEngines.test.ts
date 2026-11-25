import { describe, expect, it } from 'vitest';
import {
  computeDescriptiveSummary,
  computeLinearRegression,
  computeSimpsonsParadox,
} from './descriptiveEngine';
import {
  computeBayesDiagnostic,
  computeBayesPartition,
  updateSequentialBayes,
} from './bayesEngine';
import {
  binomialCdf,
  binomialPmf,
  computeChiSquareGof,
  computeChiSquareIndependence,
  computeOneMeanInference,
  geometricPmf,
  normalCdf,
  normalQuantile,
  poissonPmf,
  simulateCltSamples,
  studentTCdf,
  studentTCritical,
} from './distributionEngine';

describe('descriptiveEngine (UET MAT1052 Chặng 1)', () => {
  it('computes mean, median, Tukey quartiles Q1/Q3, IQR, outlier fences, sample variance/SD, and z-scores', () => {
    const res = computeDescriptiveSummary([10, 12, 14, 15, 16, 18, 20, 100]);
    expect(res.n).toBe(8);
    expect(res.mean).toBeCloseTo(25.625, 4);
    expect(res.median).toBeCloseTo(15.5, 4);
    expect(res.q1).toBeCloseTo(13, 4);
    expect(res.q3).toBeCloseTo(19, 4);
    expect(res.iqr).toBeCloseTo(6, 4);
    expect(res.lowerFence).toBeCloseTo(4, 4);
    expect(res.upperFence).toBeCloseTo(28, 4);
    expect(res.outliers).toEqual([100]);
    expect(res.whiskerLow).toBe(10);
    expect(res.whiskerHigh).toBe(20);
    expect(res.sampleVariance).toBeCloseTo(913.125, 2);
    expect(res.sampleSd).toBeCloseTo(Math.sqrt(913.125), 3);
    expect(res.zScores[7]).toBeGreaterThan(2.4);
  });

  it('handles edge cases n=0 and n=1 gracefully', () => {
    const empty = computeDescriptiveSummary([]);
    expect(empty.n).toBe(0);
    expect(empty.mean).toBe(0);

    const single = computeDescriptiveSummary([42]);
    expect(single.n).toBe(1);
    expect(single.median).toBe(42);
    expect(single.sampleSd).toBe(0);
    expect(single.zScores).toEqual([0]);
  });

  it('computes Pearson correlation r, OLS slope b1, intercept b0, R^2, and residuals', () => {
    const ols = computeLinearRegression([
      { x: 1, y: 2 },
      { x: 2, y: 4 },
      { x: 3, y: 5 },
      { x: 4, y: 4 },
      { x: 5, y: 5 },
    ]);
    expect(ols.b1).toBeCloseTo(0.6, 4);
    expect(ols.b0).toBeCloseTo(2.2, 4);
    expect(ols.r).toBeCloseTo(0.774597, 4);
    expect(ols.rSquared).toBeCloseTo(0.6, 4);
    expect(ols.residuals[0]).toBeCloseTo(2 - (2.2 + 0.6), 4);
  });

  it('detects Simpson paradox when stratified rates reverse pooled comparison', () => {
    const simpson = computeSimpsonsParadox([
      { stratum: 'Khoa Dễ', successA: 18, totalA: 20, successB: 70, totalB: 80 }, // A: 90% > B: 87.5%
      { stratum: 'Khoa Khó', successA: 24, totalA: 80, successB: 5, totalB: 20 }, // A: 30% > B: 25%
    ]);
    // Pooled: A = 42/100 (42%) < B = 75/100 (75%)!
    expect(simpson.pooledRateA).toBeCloseTo(0.42, 4);
    expect(simpson.pooledRateB).toBeCloseTo(0.75, 4);
    expect(simpson.hasParadox).toBe(true);
  });
});

describe('bayesEngine (UET MAT1052 Chặng 2)', () => {
  it('computes diagnostic PPV, NPV, P(+), and 1,000-person natural frequencies', () => {
    const res = computeBayesDiagnostic({
      prior: 0.01,
      sensitivity: 0.99,
      falsePositiveRate: 0.05,
      populationSize: 1000,
    });
    expect(res.pPositive).toBeCloseTo(0.0594, 5);
    expect(res.ppv).toBeCloseTo(0.0099 / 0.0594, 4); // ~0.1667
    expect(res.npv).toBeGreaterThan(0.999);
    expect(res.counts.truePositive).toBeCloseTo(9.9, 3);
    expect(res.counts.falsePositive).toBeCloseTo(49.5, 3);
    expect(res.counts.falseNegative).toBeCloseTo(0.1, 3);
    expect(res.counts.trueNegative).toBeCloseTo(940.5, 3);
  });

  it('computes multi-branch partition Bayes & 2-step sequential evidence updates', () => {
    const part = computeBayesPartition([
      { id: 'm1', label: 'Máy I', prior: 0.4, likelihood: 0.02 },
      { id: 'm2', label: 'Máy II', prior: 0.6, likelihood: 0.05 },
    ]);
    expect(part.pEvidence).toBeCloseTo(0.038, 5);
    expect(part.posteriors[0].posterior).toBeCloseTo(0.008 / 0.038, 5);
    expect(part.posteriors[1].posterior).toBeCloseTo(0.03 / 0.038, 5);

    const steps = updateSequentialBayes(0.01, 0.95, 0.05, ['positive', 'positive']);
    expect(steps).toHaveLength(3);
    expect(steps[1].posterior).toBeCloseTo((0.01 * 0.95) / (0.01 * 0.95 + 0.99 * 0.05), 4);
    expect(steps[2].posterior).toBeGreaterThan(0.75);
  });
});

describe('distributionEngine (UET MAT1052 Chặng 3–5)', () => {
  it('computes exact discrete Binomial, Geometric, and Poisson probabilities', () => {
    expect(binomialPmf(10, 0.5, 5)).toBeCloseTo(252 / 1024, 5);
    expect(binomialCdf(10, 0.5, 10)).toBeCloseTo(1, 6);
    expect(geometricPmf(0.25, 1)).toBeCloseTo(0.25, 6);
    expect(geometricPmf(0.25, 3)).toBeCloseTo(0.75 * 0.75 * 0.25, 6);
    expect(poissonPmf(3, 2)).toBeCloseTo((Math.exp(-3) * 9) / 2, 5);
  });

  it('computes Normal CDF & Quantile accurate to UET Z-table values', () => {
    expect(normalCdf(0)).toBeCloseTo(0.5, 5);
    expect(normalCdf(1.96)).toBeCloseTo(0.975, 4);
    expect(normalCdf(-1.96)).toBeCloseTo(0.025, 4);
    expect(normalQuantile(0.975)).toBeCloseTo(1.96, 3);
    expect(normalQuantile(0.95)).toBeCloseTo(1.64485, 3);
  });

  it('computes Student-t CDF, inverse critical values, and one-mean t-test accurately', () => {
    expect(studentTCdf(2.262157, 9)).toBeCloseTo(0.975, 4);
    expect(studentTCritical(0.025, 9)).toBeCloseTo(2.262, 3);
    expect(studentTCritical(0.025, 1000)).toBeCloseTo(1.962, 2);

    const inf = computeOneMeanInference({
      sampleMean: 105,
      mu0: 100,
      s: 10,
      n: 25,
      confidenceLevel: 0.95,
      alternative: 'two-sided',
    });
    expect(inf.se).toBeCloseTo(2, 5);
    expect(inf.statistic).toBeCloseTo(2.5, 5);
    expect(inf.df).toBe(24);
    expect(inf.pValue).toBeCloseTo(0.0196, 3);
  });

  it('computes Chi-square GOF, Independence 2x2, and deterministic CLT sampling', () => {
    const gof = computeChiSquareGof([30, 10], [20, 20]);
    expect(gof.chiSquare).toBeCloseTo(10, 5);
    expect(gof.df).toBe(1);
    expect(gof.pValue).toBeCloseTo(0.001565, 4);

    const indep = computeChiSquareIndependence([
      [20, 30],
      [30, 20],
    ]);
    expect(indep.chiSquare).toBeCloseTo(4, 5);
    expect(indep.df).toBe(1);
    expect(indep.pValue).toBeCloseTo(0.0455, 3);

    const clt = simulateCltSamples({
      populationType: 'exponential',
      sampleSize: 36,
      numSamples: 200,
      seed: 1052,
    });
    expect(clt.sampleMeans).toHaveLength(200);
    expect(clt.theoreticalSe).toBeCloseTo(clt.populationSd / 6, 4);
  });
});
