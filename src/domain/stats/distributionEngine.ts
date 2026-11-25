const LANCZOS_COEFFS = [
  0.99999999999980993, 676.5203681218851, -1259.1392167224028,
  771.32342877765313, -176.61502916214059, 12.507343278686905,
  -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7,
];

export function logGamma(z: number): number {
  if (z < 0.5) {
    return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
  }
  const shifted = z - 1;
  let x = LANCZOS_COEFFS[0];
  for (let i = 1; i < LANCZOS_COEFFS.length; i++) {
    x += LANCZOS_COEFFS[i] / (shifted + i);
  }
  const t = shifted + 7.5;
  return 0.5 * Math.log(2 * Math.PI) + (shifted + 0.5) * Math.log(t) - t + Math.log(x);
}

function logComb(n: number, k: number): number {
  if (k < 0 || k > n) return Number.NEGATIVE_INFINITY;
  if (k === 0 || k === n) return 0;
  return logGamma(n + 1) - logGamma(k + 1) - logGamma(n - k + 1);
}

export function binomialPmf(n: number, p: number, k: number): number {
  if (k < 0 || k > n || !Number.isInteger(k)) return 0;
  if (p <= 0) return k === 0 ? 1 : 0;
  if (p >= 1) return k === n ? 1 : 0;
  return Math.exp(logComb(n, k) + k * Math.log(p) + (n - k) * Math.log(1 - p));
}

export function binomialCdf(n: number, p: number, kMax: number): number {
  const upper = Math.min(n, Math.floor(kMax));
  let sum = 0;
  for (let k = 0; k <= upper; k++) {
    sum += binomialPmf(n, p, k);
  }
  return Math.min(1, sum);
}

export function geometricPmf(p: number, k: number): number {
  if (k < 1 || !Number.isInteger(k) || p <= 0) return 0;
  if (p >= 1) return k === 1 ? 1 : 0;
  return Math.pow(1 - p, k - 1) * p;
}

export function geometricCdf(p: number, kMax: number): number {
  if (kMax < 1 || p <= 0) return 0;
  return 1 - Math.pow(1 - p, Math.floor(kMax));
}

export function poissonPmf(lambda: number, k: number): number {
  if (lambda <= 0) return k === 0 ? 1 : 0;
  if (k < 0 || !Number.isInteger(k)) return 0;
  return Math.exp(-lambda + k * Math.log(lambda) - logGamma(k + 1));
}

export function poissonCdf(lambda: number, kMax: number): number {
  const upper = Math.floor(kMax);
  if (upper < 0) return 0;
  let sum = 0;
  for (let k = 0; k <= upper; k++) {
    sum += poissonPmf(lambda, k);
  }
  return Math.min(1, sum);
}

export function erf(x: number): number {
  const sign = x >= 0 ? 1 : -1;
  const absX = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * absX);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t +
      0.254829592) *
      t) *
      Math.exp(-absX * absX);
  return sign * y;
}

export function normalPdf(x: number, mu = 0, sigma = 1): number {
  if (sigma <= 0) return 0;
  const z = (x - mu) / sigma;
  return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
}

export function normalCdf(x: number, mu = 0, sigma = 1): number {
  if (sigma <= 0) return x >= mu ? 1 : 0;
  const z = (x - mu) / sigma;
  return 0.5 * (1 + erf(z / Math.SQRT2));
}

/**
 * Rational inverse standard normal CDF (Acklam's approximation, max error < 1.15e-9).
 */
export function normalQuantile(p: number): number {
  if (p <= 0) return Number.NEGATIVE_INFINITY;
  if (p >= 1) return Number.POSITIVE_INFINITY;
  if (p === 0.5) return 0;

  const a = [
    -3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2,
    1.38357751867269e2, -3.066479806614716e1, 2.506628277459239,
  ];
  const b = [
    -5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2,
    6.680131188771972e1, -1.328068155288572e1,
  ];
  const c = [
    -7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838,
    -2.549732539343734, 4.374664141464968, 2.938163982698783,
  ];
  const d = [
    7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996, 3.754408661907416,
  ];

  const pLow = 0.02425;
  const pHigh = 1 - pLow;

  if (p < pLow) {
    const q = Math.sqrt(-2 * Math.log(p));
    return (
      (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
    );
  }
  if (p <= pHigh) {
    const q = p - 0.5;
    const r = q * q;
    return (
      ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) /
      (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1)
    );
  }
  const q = Math.sqrt(-2 * Math.log(1 - p));
  return -(
    (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
    ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
  );
}

function betaCf(a: number, b: number, x: number): number {
  const MAXIT = 200;
  const EPS = 3e-9;
  const FPMIN = 1e-30;
  const qab = a + b;
  const qap = a + 1;
  const qam = a - 1;
  let c = 1;
  let d = 1 - (qab * x) / qap;
  if (Math.abs(d) < FPMIN) d = FPMIN;
  d = 1 / d;
  let h = d;
  for (let m = 1; m <= MAXIT; m++) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    h *= d * c;
    aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < EPS) break;
  }
  return h;
}

function betaInc(x: number, a: number, b: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const bt = Math.exp(
    logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log(1 - x),
  );
  if (x < (a + 1) / (a + b + 2)) {
    return (bt * betaCf(a, b, x)) / a;
  }
  return 1 - (bt * betaCf(b, a, 1 - x)) / b;
}

export function studentTPdf(t: number, df: number): number {
  if (!Number.isFinite(df) || df <= 0) return normalPdf(t);
  const coeff =
    Math.exp(logGamma((df + 1) / 2) - logGamma(df / 2)) / Math.sqrt(df * Math.PI);
  return coeff * Math.pow(1 + (t * t) / df, -(df + 1) / 2);
}

export function studentTCdf(t: number, df: number): number {
  if (!Number.isFinite(df) || df >= 10_000) return normalCdf(t);
  if (t === 0) return 0.5;
  const x = df / (df + t * t);
  const ibeta = betaInc(x, df / 2, 0.5);
  return t > 0 ? 1 - 0.5 * ibeta : 0.5 * ibeta;
}

export function studentTCritical(alphaUpperTail: number, df: number): number {
  if (alphaUpperTail <= 0 || alphaUpperTail >= 0.5) {
    throw new Error('alphaUpperTail must lie strictly inside (0, 0.5)');
  }
  if (!Number.isFinite(df) || df >= 10_000) {
    return normalQuantile(1 - alphaUpperTail);
  }
  const targetCdf = 1 - alphaUpperTail;
  let lo = 0;
  let hi = 200;
  for (let i = 0; i < 60; i++) {
    const mid = 0.5 * (lo + hi);
    if (studentTCdf(mid, df) < targetCdf) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return 0.5 * (lo + hi);
}

function regularizedGammaP(a: number, x: number): number {
  if (x <= 0) return 0;
  const EPS = 1e-10;
  const gln = logGamma(a);
  if (x < a + 1) {
    let ap = a;
    let sum = 1 / a;
    let del = sum;
    for (let n = 1; n <= 200; n++) {
      ap += 1;
      del *= x / ap;
      sum += del;
      if (Math.abs(del) < Math.abs(sum) * EPS) {
        return sum * Math.exp(-x + a * Math.log(x) - gln);
      }
    }
    return sum * Math.exp(-x + a * Math.log(x) - gln);
  }
  // Continued fraction for Q(a, x), then P = 1 - Q
  const FPMIN = 1e-30;
  let b = x + 1 - a;
  let c = 1 / FPMIN;
  let d = 1 / b;
  let h = d;
  for (let i = 1; i <= 200; i++) {
    const an = -i * (i - a);
    b += 2;
    d = an * d + b;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = b + an / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < EPS) break;
  }
  const q = Math.exp(-x + a * Math.log(x) - gln) * h;
  return Math.max(0, Math.min(1, 1 - q));
}

export function chiSquareCdf(x: number, df: number): number {
  if (x <= 0 || df <= 0) return 0;
  return regularizedGammaP(df / 2, x / 2);
}

export interface ChiSquareResult {
  chiSquare: number;
  df: number;
  pValue: number;
  expected: number[] | number[][];
}

export function computeChiSquareGof(observed: number[], expected: number[]): ChiSquareResult {
  const k = Math.min(observed.length, expected.length);
  let chiSquare = 0;
  for (let i = 0; i < k; i++) {
    if (expected[i] > 0) {
      chiSquare += (observed[i] - expected[i]) ** 2 / expected[i];
    }
  }
  const df = Math.max(1, k - 1);
  return {
    chiSquare,
    df,
    pValue: Math.max(0, 1 - chiSquareCdf(chiSquare, df)),
    expected: expected.slice(0, k),
  };
}

export function computeChiSquareIndependence(matrix: number[][]): ChiSquareResult {
  const rows = matrix.length;
  const cols = matrix[0]?.length ?? 0;
  const rowTotals = matrix.map((r) => r.reduce((a, b) => a + b, 0));
  const colTotals = Array.from({ length: cols }, (_, c) =>
    matrix.reduce((sum, r) => sum + (r[c] ?? 0), 0),
  );
  const grandTotal = rowTotals.reduce((a, b) => a + b, 0);

  let chiSquare = 0;
  const expected: number[][] = Array.from({ length: rows }, () => Array(cols).fill(0));
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const exp = grandTotal > 0 ? (rowTotals[r] * colTotals[c]) / grandTotal : 0;
      expected[r][c] = exp;
      if (exp > 0) {
        chiSquare += ((matrix[r][c] ?? 0) - exp) ** 2 / exp;
      }
    }
  }
  const df = Math.max(1, (rows - 1) * (cols - 1));
  return {
    chiSquare,
    df,
    pValue: Math.max(0, 1 - chiSquareCdf(chiSquare, df)),
    expected,
  };
}

export interface OneMeanInferenceInput {
  sampleMean: number;
  mu0: number;
  s: number;
  n: number;
  confidenceLevel: number;
  alternative: 'two-sided' | 'greater' | 'less';
  knownSigma?: boolean;
}

export interface OneMeanInferenceResult {
  se: number;
  df: number;
  criticalValue: number;
  marginOfError: number;
  ciLow: number;
  ciHigh: number;
  statistic: number;
  pValue: number;
}

export function computeOneMeanInference(input: OneMeanInferenceInput): OneMeanInferenceResult {
  const n = Math.max(2, Math.round(input.n));
  const se = input.s / Math.sqrt(n);
  const df = input.knownSigma ? Number.POSITIVE_INFINITY : n - 1;
  const alpha = Math.max(0.001, Math.min(0.49, 1 - input.confidenceLevel));
  const criticalValue = input.knownSigma
    ? normalQuantile(1 - alpha / 2)
    : studentTCritical(alpha / 2, df);
  const marginOfError = criticalValue * se;
  const ciLow = input.sampleMean - marginOfError;
  const ciHigh = input.sampleMean + marginOfError;
  const statistic = se > 0 ? (input.sampleMean - input.mu0) / se : 0;

  const cdfAtStat = input.knownSigma ? normalCdf(statistic) : studentTCdf(statistic, df);
  let pValue: number;
  if (input.alternative === 'greater') {
    pValue = 1 - cdfAtStat;
  } else if (input.alternative === 'less') {
    pValue = cdfAtStat;
  } else {
    pValue = Math.min(1, 2 * Math.min(cdfAtStat, 1 - cdfAtStat));
  }

  return { se, df, criticalValue, marginOfError, ciLow, ciHigh, statistic, pValue };
}

export interface CltSimulationInput {
  populationType: 'exponential' | 'uniform';
  sampleSize: number;
  numSamples: number;
  seed?: number;
}

export interface CltSimulationResult {
  populationMean: number;
  populationSd: number;
  theoreticalSe: number;
  empiricalMean: number;
  empiricalSe: number;
  sampleMeans: number[];
}

function createMulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function simulateCltSamples(input: CltSimulationInput): CltSimulationResult {
  const rng = createMulberry32(input.seed ?? 1052);
  const n = Math.max(1, Math.round(input.sampleSize));
  const k = Math.max(10, Math.round(input.numSamples));
  const isExp = input.populationType === 'exponential';

  const populationMean = isExp ? 1 : 0.5;
  const populationSd = isExp ? 1 : Math.sqrt(1 / 12);
  const theoreticalSe = populationSd / Math.sqrt(n);

  const sampleMeans: number[] = [];
  for (let i = 0; i < k; i++) {
    let sum = 0;
    for (let j = 0; j < n; j++) {
      const u = Math.max(1e-9, rng());
      sum += isExp ? -Math.log(u) : u;
    }
    sampleMeans.push(sum / n);
  }

  const empiricalMean = sampleMeans.reduce((a, b) => a + b, 0) / k;
  const empiricalVar =
    sampleMeans.reduce((acc, m) => acc + (m - empiricalMean) ** 2, 0) / Math.max(1, k - 1);

  return {
    populationMean,
    populationSd,
    theoreticalSe,
    empiricalMean,
    empiricalSe: Math.sqrt(empiricalVar),
    sampleMeans,
  };
}
