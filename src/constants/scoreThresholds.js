export const SCORE_THRESHOLDS = {
  good: 80,
  warning: 50,
};

export const MAX_TOLERABLE_DIFF = {
  spineAngle: 25,
  hipRotation: 40,
  shoulderRotation: 40,
  leftElbow: 45,
  rightElbow: 45,
  leftKnee: 35,
  rightKnee: 35,
  headStability: 0.25,
  weightDistribution: 0.45,
};

export const JOINT_IMPORTANCE = {
  spineAngle: 0.20,
  hipRotation: 0.15,
  shoulderRotation: 0.15,
  leftElbow: 0.10,
  rightElbow: 0.10,
  leftKnee: 0.08,
  rightKnee: 0.08,
  headStability: 0.07,
  weightDistribution: 0.07,
};

export function getScoreLevel(score) {
  if (score >= SCORE_THRESHOLDS.good) return 'good';
  if (score >= SCORE_THRESHOLDS.warning) return 'warning';
  return 'bad';
}

export const SCORE_LEVEL_COLORS = {
  good: '#22c55e',
  warning: '#eab308',
  bad: '#ef4444',
};
