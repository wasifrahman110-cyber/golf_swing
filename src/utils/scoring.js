import { JOINT_ANGLES } from '../constants/jointDefinitions';
import { PHASE_WEIGHTS } from '../constants/swingPhases';
import { MAX_TOLERABLE_DIFF, JOINT_IMPORTANCE } from '../constants/scoreThresholds';

export function computeJointFrameScore(diff, jointName) {
  const maxDiff = MAX_TOLERABLE_DIFF[jointName];
  if (!maxDiff) return 100;
  return Math.max(0, Math.round(100 * (1 - Math.min(1, diff / maxDiff))));
}

export function computeScores(comparisonResult) {
  const { perFrame, perJoint, perPhase } = comparisonResult;

  // Per-joint scores
  const jointScores = {};
  for (const [jointName, joint] of Object.entries(JOINT_ANGLES)) {
    const jointData = perJoint[jointName];
    if (!jointData || jointData.avgDiff === undefined) {
      jointScores[jointName] = 100;
      continue;
    }

    // Weighted average across phases
    let weightedSum = 0;
    let totalWeight = 0;

    for (const [phase, phaseData] of Object.entries(jointData.phases)) {
      const phaseWeight = PHASE_WEIGHTS[phase] || 0.1;
      const relevance = joint.phaseRelevance[phase] || 0.5;
      const weight = phaseWeight * relevance;
      const score = computeJointFrameScore(phaseData.avgDiff, jointName);
      weightedSum += score * weight;
      totalWeight += weight;
    }

    jointScores[jointName] = totalWeight > 0
      ? Math.round(weightedSum / totalWeight)
      : 100;
  }

  // Per-phase scores
  const phaseScores = {};
  for (const [phase, phaseData] of Object.entries(perPhase)) {
    let weightedSum = 0;
    let totalWeight = 0;

    for (const [jointName, avgDiff] of Object.entries(phaseData.jointDiffs)) {
      const importance = JOINT_IMPORTANCE[jointName] || 0.05;
      const score = computeJointFrameScore(avgDiff, jointName);
      weightedSum += score * importance;
      totalWeight += importance;
    }

    phaseScores[phase] = totalWeight > 0
      ? Math.round(weightedSum / totalWeight)
      : 100;
  }

  // Overall score
  let overallWeightedSum = 0;
  let overallTotalWeight = 0;
  for (const [jointName, score] of Object.entries(jointScores)) {
    const importance = JOINT_IMPORTANCE[jointName] || 0.05;
    overallWeightedSum += score * importance;
    overallTotalWeight += importance;
  }

  const overall = overallTotalWeight > 0
    ? Math.round(overallWeightedSum / overallTotalWeight)
    : 100;

  // Flags: identify which joints need attention
  const flags = {};
  for (const [jointName, score] of Object.entries(jointScores)) {
    if (score >= 80) flags[jointName] = 'good';
    else if (score >= 50) flags[jointName] = 'warning';
    else flags[jointName] = 'bad';
  }

  return {
    overall,
    jointScores,
    phaseScores,
    flags,
  };
}
