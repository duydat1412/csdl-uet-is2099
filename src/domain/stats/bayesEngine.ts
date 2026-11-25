export interface BayesDiagnosticInput {
  prior: number;
  sensitivity: number;
  falsePositiveRate: number;
  populationSize?: number;
}

export interface BayesDiagnosticResult {
  prior: number;
  sensitivity: number;
  falsePositiveRate: number;
  populationSize: number;
  pPositive: number;
  pNegative: number;
  ppv: number;
  npv: number;
  counts: {
    diseasePositive: number;
    diseaseNegative: number;
    truePositive: number;
    falseNegative: number;
    falsePositive: number;
    trueNegative: number;
  };
}

export interface BayesHypothesisInput {
  id: string;
  label: string;
  prior: number;
  likelihood: number;
}

export interface BayesPartitionResult {
  pEvidence: number;
  posteriors: Array<BayesHypothesisInput & { joint: number; posterior: number }>;
}

export interface SequentialBayesStep {
  step: number;
  observation: 'initial' | 'positive' | 'negative';
  prior: number;
  posterior: number;
}

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

/**
 * Computes exact Bayes diagnostic probabilities (PPV, NPV) plus Gigerenzer-style natural frequencies.
 */
export function computeBayesDiagnostic(input: BayesDiagnosticInput): BayesDiagnosticResult {
  const prior = clamp01(input.prior);
  const sensitivity = clamp01(input.sensitivity);
  const falsePositiveRate = clamp01(input.falsePositiveRate);
  const populationSize = Math.max(1, input.populationSize ?? 1000);

  const jointPos = prior * sensitivity;
  const jointFalsePos = (1 - prior) * falsePositiveRate;
  const pPositive = jointPos + jointFalsePos;
  const pNegative = 1 - pPositive;

  const ppv = pPositive > 0 ? jointPos / pPositive : 0;
  const npv = pNegative > 0 ? ((1 - prior) * (1 - falsePositiveRate)) / pNegative : 0;

  return {
    prior,
    sensitivity,
    falsePositiveRate,
    populationSize,
    pPositive,
    pNegative,
    ppv,
    npv,
    counts: {
      diseasePositive: populationSize * prior,
      diseaseNegative: populationSize * (1 - prior),
      truePositive: populationSize * jointPos,
      falseNegative: populationSize * prior * (1 - sensitivity),
      falsePositive: populationSize * jointFalsePos,
      trueNegative: populationSize * (1 - prior) * (1 - falsePositiveRate),
    },
  };
}

/**
 * Solves Law of Total Probability and posterior probabilities across multiple disjoint hypotheses.
 */
export function computeBayesPartition(hypotheses: BayesHypothesisInput[]): BayesPartitionResult {
  const joints = hypotheses.map((h) => ({
    ...h,
    joint: Math.max(0, h.prior) * clamp01(h.likelihood),
  }));
  const pEvidence = joints.reduce((acc, h) => acc + h.joint, 0);
  return {
    pEvidence,
    posteriors: joints.map((h) => ({
      ...h,
      posterior: pEvidence > 0 ? h.joint / pEvidence : 0,
    })),
  };
}

/**
 * Performs multi-step sequential Bayesian belief updating for repeated independent tests.
 */
export function updateSequentialBayes(
  initialPrior: number,
  sensitivity: number,
  falsePositiveRate: number,
  observations: Array<'positive' | 'negative'>,
): SequentialBayesStep[] {
  let current = clamp01(initialPrior);
  const sens = clamp01(sensitivity);
  const fpr = clamp01(falsePositiveRate);

  const history: SequentialBayesStep[] = [
    { step: 0, observation: 'initial', prior: current, posterior: current },
  ];

  observations.forEach((obs, idx) => {
    const prior = current;
    let nextPosterior = prior;
    if (obs === 'positive') {
      const denom = prior * sens + (1 - prior) * fpr;
      nextPosterior = denom > 0 ? (prior * sens) / denom : prior;
    } else {
      const denom = prior * (1 - sens) + (1 - prior) * (1 - fpr);
      nextPosterior = denom > 0 ? (prior * (1 - sens)) / denom : prior;
    }
    current = nextPosterior;
    history.push({
      step: idx + 1,
      observation: obs,
      prior,
      posterior: nextPosterior,
    });
  });

  return history;
}
