import { PHASE_NAMES } from '../constants/swingPhases';
import { JOINT_ANGLES } from '../constants/jointDefinitions';
import { computeJointValue } from './comparison';

// Compute a pose feature vector (all joint values) for DTW distance computation
function poseFeatureVector(pose) {
  if (!pose?.worldLandmarks) return null;
  const features = [];
  for (const joint of Object.values(JOINT_ANGLES)) {
    features.push(computeJointValue(pose.worldLandmarks, joint));
  }
  return features;
}

// Euclidean distance between two feature vectors
function featureDistance(a, b) {
  if (!a || !b || a.length !== b.length) return Infinity;
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    sum += (a[i] - b[i]) ** 2;
  }
  return Math.sqrt(sum);
}

export function alignByPhase(masterPhases, playerPhases, masterPoses, playerPoses) {
  const alignedPairs = [];

  for (const phaseName of PHASE_NAMES) {
    const mPhase = masterPhases[phaseName];
    const pPhase = playerPhases[phaseName];
    if (!mPhase || !pPhase) continue;

    const mLen = mPhase.end - mPhase.start + 1;
    const pLen = pPhase.end - pPhase.start + 1;

    if (mLen <= 0 || pLen <= 0) continue;

    // Extract pose slices for this phase
    const mSlice = masterPoses.slice(mPhase.start, mPhase.end + 1);
    const pSlice = playerPoses.slice(pPhase.start, pPhase.end + 1);

    // Use DTW for phases with significant length difference (ratio > 1.5) or
    // when either side has enough frames to benefit from non-linear alignment
    const lengthRatio = Math.max(mLen, pLen) / Math.min(mLen, pLen);

    if (mLen >= 4 && pLen >= 4 && lengthRatio > 1.3) {
      // Use DTW for better alignment when lengths differ significantly
      const mFeatures = mSlice.map(poseFeatureVector);
      const pFeatures = pSlice.map(poseFeatureVector);
      const path = dtwConstrained(mFeatures, pFeatures, featureDistance, 0.3);

      // Deduplicate: pick one player frame per master frame (prefer diagonal moves)
      const seen = new Set();
      for (const [mi, pi] of path) {
        const mIdx = mPhase.start + mi;
        const pIdx = pPhase.start + pi;
        if (!seen.has(mIdx) && mIdx < masterPoses.length && pIdx < playerPoses.length) {
          seen.add(mIdx);
          alignedPairs.push({ masterIdx: mIdx, playerIdx: pIdx, phase: phaseName });
        }
      }
    } else {
      // Linear interpolation for phases with similar lengths
      for (let i = 0; i < mLen; i++) {
        const t = mLen === 1 ? 0 : i / (mLen - 1);
        const pIdx = Math.min(
          pPhase.start + Math.round(t * (pLen - 1)),
          pPhase.end
        );
        const mIdx = mPhase.start + i;

        if (mIdx < masterPoses.length && pIdx < playerPoses.length) {
          alignedPairs.push({ masterIdx: mIdx, playerIdx: pIdx, phase: phaseName });
        }
      }
    }
  }

  return alignedPairs;
}

export function dtwConstrained(seq1, seq2, distFunc, bandWidth = 0.2) {
  const n = seq1.length;
  const m = seq2.length;

  if (n === 0 || m === 0) return [];

  const w = Math.max(
    Math.ceil(bandWidth * Math.max(n, m)),
    Math.abs(n - m)
  );

  const dp = Array.from({ length: n + 1 }, () =>
    new Float64Array(m + 1).fill(Infinity)
  );
  dp[0][0] = 0;

  for (let i = 1; i <= n; i++) {
    const jStart = Math.max(1, i - w);
    const jEnd = Math.min(m, i + w);
    for (let j = jStart; j <= jEnd; j++) {
      const cost = distFunc(seq1[i - 1], seq2[j - 1]);
      dp[i][j] = cost + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }

  const path = [];
  let i = n;
  let j = m;
  while (i > 0 && j > 0) {
    path.unshift([i - 1, j - 1]);
    const candidates = [
      { val: dp[i - 1][j - 1], di: -1, dj: -1 },
      { val: dp[i - 1][j], di: -1, dj: 0 },
      { val: dp[i][j - 1], di: 0, dj: -1 },
    ];
    const best = candidates.reduce((a, b) => (a.val <= b.val ? a : b));
    i += best.di;
    j += best.dj;
  }

  return path;
}
