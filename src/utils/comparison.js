import { JOINT_ANGLES } from '../constants/jointDefinitions';
import { SWING_PHASES } from '../constants/swingPhases';
import { angleAtVertex, angleFromVertical, rotationAngleXZ } from './angles';
import { midpoint } from './landmarks';
import { distance } from './vectorMath';

export function computeJointValue(worldLandmarks, joint) {
  const lm = worldLandmarks;

  switch (joint.type) {
    case 'vertex': {
      const [a, b, c] = joint.landmarks;
      return angleAtVertex(lm[a], lm[b], lm[c]);
    }
    case 'midpoint-vertical': {
      const [lh, rh, ls, rs] = joint.landmarks;
      const hipMid = midpoint(lm, lh, rh);
      const shoulderMid = midpoint(lm, ls, rs);
      return angleFromVertical(hipMid, shoulderMid);
    }
    case 'rotation-xz': {
      const [a, b] = joint.landmarks;
      return rotationAngleXZ(lm[a], lm[b]);
    }
    case 'position-relative': {
      const [nose, lh, rh] = joint.landmarks;
      const hipMid = midpoint(lm, lh, rh);
      const shoulderToHipDist = distance(
        midpoint(lm, 11, 12),
        hipMid
      );
      if (shoulderToHipDist === 0) return 0;
      return distance(lm[nose], hipMid) / shoulderToHipDist;
    }
    case 'weight-balance': {
      const [lh, rh, la, ra] = joint.landmarks;
      const hipMid = midpoint(lm, lh, rh);
      const ankleMid = midpoint(lm, la, ra);
      const ankleSpread = Math.abs(lm[la].x - lm[ra].x);
      if (ankleSpread === 0) return 0;
      return (hipMid.x - ankleMid.x) / ankleSpread;
    }
    default:
      return 0;
  }
}

function computeJointDiff(masterValue, playerValue, joint) {
  if (joint.type === 'rotation-xz') {
    // For rotation, we compare relative change, not absolute angle
    return Math.abs(masterValue - playerValue);
  }
  return Math.abs(masterValue - playerValue);
}

export function comparePoses(alignedPairs, masterPoses, playerPoses) {
  const perFrame = [];
  const perJointAccum = {};
  const perPhaseAccum = {};

  // Initialize accumulators
  for (const jointName of Object.keys(JOINT_ANGLES)) {
    perJointAccum[jointName] = { diffs: [], phases: {} };
  }

  for (const pair of alignedPairs) {
    const masterWL = masterPoses[pair.masterIdx]?.worldLandmarks;
    const playerWL = playerPoses[pair.playerIdx]?.worldLandmarks;

    if (!masterWL || !playerWL) continue;

    const frameResult = { phase: pair.phase, joints: {} };

    for (const [jointName, joint] of Object.entries(JOINT_ANGLES)) {
      const masterVal = computeJointValue(masterWL, joint);
      const playerVal = computeJointValue(playerWL, joint);
      const diff = computeJointDiff(masterVal, playerVal, joint);

      frameResult.joints[jointName] = {
        masterValue: masterVal,
        playerValue: playerVal,
        diff,
      };

      perJointAccum[jointName].diffs.push({ diff, phase: pair.phase });

      if (!perJointAccum[jointName].phases[pair.phase]) {
        perJointAccum[jointName].phases[pair.phase] = [];
      }
      perJointAccum[jointName].phases[pair.phase].push(diff);
    }

    perFrame.push(frameResult);
  }

  // Aggregate per-joint (using only swing-relevant phases for avgDiff/maxDiff)
  const perJoint = {};
  for (const [jointName, accum] of Object.entries(perJointAccum)) {
    // Filter diffs to only include swing phases for the summary stats
    const swingDiffs = accum.diffs
      .filter((d) => SWING_PHASES.includes(d.phase))
      .map((d) => d.diff);
    const allDiffs = swingDiffs.length > 0 ? swingDiffs : accum.diffs.map((d) => d.diff);
    perJoint[jointName] = {
      avgDiff: allDiffs.length > 0 ? allDiffs.reduce((a, b) => a + b, 0) / allDiffs.length : 0,
      maxDiff: allDiffs.length > 0 ? Math.max(...allDiffs) : 0,
      phases: {},
    };

    for (const [phase, diffs] of Object.entries(accum.phases)) {
      perJoint[jointName].phases[phase] = {
        avgDiff: diffs.reduce((a, b) => a + b, 0) / diffs.length,
        maxDiff: Math.max(...diffs),
      };
    }
  }

  // Aggregate per-phase
  const perPhase = {};
  const phaseFrames = {};
  for (const frame of perFrame) {
    if (!phaseFrames[frame.phase]) phaseFrames[frame.phase] = [];
    phaseFrames[frame.phase].push(frame);
  }

  for (const [phase, frames] of Object.entries(phaseFrames)) {
    const jointDiffs = {};
    for (const jointName of Object.keys(JOINT_ANGLES)) {
      const diffs = frames
        .map((f) => f.joints[jointName]?.diff)
        .filter((d) => d !== undefined);
      if (diffs.length > 0) {
        jointDiffs[jointName] = diffs.reduce((a, b) => a + b, 0) / diffs.length;
      }
    }
    perPhase[phase] = { jointDiffs };
  }

  return { perFrame, perJoint, perPhase };
}

export function normalizeRotations(alignedPairs, masterPoses, playerPoses) {
  // Get address-phase rotation baseline for both master and player
  const addressPairs = alignedPairs.filter((p) => p.phase === 'address');
  if (addressPairs.length === 0) return { masterOffset: 0, playerOffset: 0 };

  const rotJoints = Object.entries(JOINT_ANGLES).filter(
    ([, j]) => j.type === 'rotation-xz'
  );

  const offsets = {};
  for (const [jointName, joint] of rotJoints) {
    const masterVals = addressPairs.map((p) =>
      computeJointValue(masterPoses[p.masterIdx].worldLandmarks, joint)
    );
    const playerVals = addressPairs.map((p) =>
      computeJointValue(playerPoses[p.playerIdx].worldLandmarks, joint)
    );

    offsets[jointName] = {
      master: masterVals.reduce((a, b) => a + b, 0) / masterVals.length,
      player: playerVals.reduce((a, b) => a + b, 0) / playerVals.length,
    };
  }

  return offsets;
}
