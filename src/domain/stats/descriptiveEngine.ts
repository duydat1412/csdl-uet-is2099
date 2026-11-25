export interface DescriptiveSummary {
  n: number;
  sorted: number[];
  min: number;
  max: number;
  mean: number;
  median: number;
  q1: number;
  q3: number;
  iqr: number;
  lowerFence: number;
  upperFence: number;
  whiskerLow: number;
  whiskerHigh: number;
  outliers: number[];
  sampleVariance: number;
  sampleSd: number;
  zScores: number[];
}

export interface LinearRegressionPoint {
  x: number;
  y: number;
}

export interface LinearRegressionResult {
  n: number;
  meanX: number;
  meanY: number;
  b0: number;
  b1: number;
  r: number;
  rSquared: number;
  residuals: number[];
  rmse: number;
}

export interface SimpsonStratumInput {
  stratum: string;
  successA: number;
  totalA: number;
  successB: number;
  totalB: number;
}

export interface SimpsonStratumResult extends SimpsonStratumInput {
  rateA: number;
  rateB: number;
}

export interface SimpsonParadoxResult {
  strata: SimpsonStratumResult[];
  pooledRateA: number;
  pooledRateB: number;
  pooledSuccessA: number;
  pooledTotalA: number;
  pooledSuccessB: number;
  pooledTotalB: number;
  hasParadox: boolean;
}

function medianOfSorted(sorted: number[]): number {
  const n = sorted.length;
  if (n === 0) return 0;
  const mid = Math.floor(n / 2);
  return n % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

/**
 * Computes univariate descriptive statistics following VNU-UET MAT1052 Tukey quartile & sample SD conventions.
 */
export function computeDescriptiveSummary(values: number[]): DescriptiveSummary {
  const valid = values.filter((v) => Number.isFinite(v));
  const n = valid.length;
  if (n === 0) {
    return {
      n: 0,
      sorted: [],
      min: 0,
      max: 0,
      mean: 0,
      median: 0,
      q1: 0,
      q3: 0,
      iqr: 0,
      lowerFence: 0,
      upperFence: 0,
      whiskerLow: 0,
      whiskerHigh: 0,
      outliers: [],
      sampleVariance: 0,
      sampleSd: 0,
      zScores: [],
    };
  }

  const sorted = [...valid].sort((a, b) => a - b);
  const mean = valid.reduce((acc, v) => acc + v, 0) / n;
  const median = medianOfSorted(sorted);

  const mid = Math.floor(n / 2);
  const lowerHalf = n === 1 ? sorted : sorted.slice(0, mid);
  const upperHalf =
    n === 1 ? sorted : n % 2 === 0 ? sorted.slice(mid) : sorted.slice(mid + 1);

  const q1 = medianOfSorted(lowerHalf);
  const q3 = medianOfSorted(upperHalf);
  const iqr = q3 - q1;
  const lowerFence = q1 - 1.5 * iqr;
  const upperFence = q3 + 1.5 * iqr;

  const outliers = sorted.filter((v) => v < lowerFence || v > upperFence);
  const nonOutliers = sorted.filter((v) => v >= lowerFence && v <= upperFence);
  const whiskerLow = nonOutliers.length > 0 ? nonOutliers[0] : sorted[0];
  const whiskerHigh =
    nonOutliers.length > 0 ? nonOutliers[nonOutliers.length - 1] : sorted[n - 1];

  const sumSq = valid.reduce((acc, v) => acc + (v - mean) ** 2, 0);
  const sampleVariance = n > 1 ? sumSq / (n - 1) : 0;
  const sampleSd = Math.sqrt(sampleVariance);
  const zScores = valid.map((v) => (sampleSd > 0 ? (v - mean) / sampleSd : 0));

  return {
    n,
    sorted,
    min: sorted[0],
    max: sorted[n - 1],
    mean,
    median,
    q1,
    q3,
    iqr,
    lowerFence,
    upperFence,
    whiskerLow,
    whiskerHigh,
    outliers,
    sampleVariance,
    sampleSd,
    zScores,
  };
}

/**
 * Fits Ordinary Least Squares line y_hat = b0 + b1*x and computes Pearson r, R^2, and point residuals.
 */
export function computeLinearRegression(points: LinearRegressionPoint[]): LinearRegressionResult {
  const valid = points.filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
  const n = valid.length;
  if (n === 0) {
    return { n: 0, meanX: 0, meanY: 0, b0: 0, b1: 0, r: 0, rSquared: 0, residuals: [], rmse: 0 };
  }

  const meanX = valid.reduce((acc, p) => acc + p.x, 0) / n;
  const meanY = valid.reduce((acc, p) => acc + p.y, 0) / n;

  let sxx = 0;
  let syy = 0;
  let sxy = 0;
  for (const p of valid) {
    const dx = p.x - meanX;
    const dy = p.y - meanY;
    sxx += dx * dx;
    syy += dy * dy;
    sxy += dx * dy;
  }

  const b1 = sxx > 0 ? sxy / sxx : 0;
  const b0 = meanY - b1 * meanX;
  const r = sxx > 0 && syy > 0 ? sxy / Math.sqrt(sxx * syy) : 0;
  const rSquared = r * r;
  const residuals = valid.map((p) => p.y - (b0 + b1 * p.x));
  const sse = residuals.reduce((acc, e) => acc + e * e, 0);
  const rmse = n > 2 ? Math.sqrt(sse / (n - 2)) : 0;

  return { n, meanX, meanY, b0, b1, r, rSquared, residuals, rmse };
}

/**
 * Evaluates Simpson's Paradox by comparing subgroup success rates against aggregated pooled rates.
 */
export function computeSimpsonsParadox(strata: SimpsonStratumInput[]): SimpsonParadoxResult {
  const computed: SimpsonStratumResult[] = strata.map((s) => ({
    ...s,
    rateA: s.totalA > 0 ? s.successA / s.totalA : 0,
    rateB: s.totalB > 0 ? s.successB / s.totalB : 0,
  }));

  const pooledSuccessA = computed.reduce((acc, s) => acc + s.successA, 0);
  const pooledTotalA = computed.reduce((acc, s) => acc + s.totalA, 0);
  const pooledSuccessB = computed.reduce((acc, s) => acc + s.successB, 0);
  const pooledTotalB = computed.reduce((acc, s) => acc + s.totalB, 0);

  const pooledRateA = pooledTotalA > 0 ? pooledSuccessA / pooledTotalA : 0;
  const pooledRateB = pooledTotalB > 0 ? pooledSuccessB / pooledTotalB : 0;

  const allStrataPreferA = computed.length > 0 && computed.every((s) => s.rateA > s.rateB);
  const allStrataPreferB = computed.length > 0 && computed.every((s) => s.rateB > s.rateA);
  const hasParadox =
    (allStrataPreferA && pooledRateA < pooledRateB) ||
    (allStrataPreferB && pooledRateB < pooledRateA);

  return {
    strata: computed,
    pooledRateA,
    pooledRateB,
    pooledSuccessA,
    pooledTotalA,
    pooledSuccessB,
    pooledTotalB,
    hasParadox,
  };
}
