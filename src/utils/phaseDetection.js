import { LANDMARK } from './landmarks';
import { distance } from './vectorMath';
import { PHASE_NAMES } from '../constants/swingPhases';

function computeYRange(positions) {
  const ys = positions.map((p) => p.y);
  return Math.max(...ys) - Math.min(...ys);
}

function computeVelocities(positions) {
  const velocities = [0];
  for (let i = 1; i < positions.length; i++) {
    velocities.push(distance(positions[i], positions[i - 1]));
  }
  return velocities;
}

function movingAverage(data, windowSize) {
  const result = [];
  const half = Math.floor(windowSize / 2);
  for (let i = 0; i < data.length; i++) {
    const start = Math.max(0, i - half);
    const end = Math.min(data.length - 1, i + half);
    let sum = 0;
    for (let j = start; j <= end; j++) sum += data[j];
    result.push(sum / (end - start + 1));
  }
  return result;
}

function standardDeviation(data) {
  const mean = data.reduce((a, b) => a + b, 0) / data.length;
  const sqDiffs = data.map((v) => (v - mean) ** 2);
  return Math.sqrt(sqDiffs.reduce((a, b) => a + b, 0) / data.length);
}

export function detectSwingPhases(poses) {
  if (poses.length < 20) {
    return { phases: createSinglePhase(poses), leadWristSide: 'left' };
  }

  const leftWristPositions = poses.map((p) => p.worldLandmarks[LANDMARK.LEFT_WRIST]);
  const rightWristPositions = poses.map((p) => p.worldLandmarks[LANDMARK.RIGHT_WRIST]);

  const leftRange = computeYRange(leftWristPositions);
  const rightRange = computeYRange(rightWristPositions);
  const wristPositions = leftRange >= rightRange ? leftWristPositions : rightWristPositions;
  const leadWristSide = leftRange >= rightRange ? 'left' : 'right';

  const velocities = computeVelocities(wristPositions);
  const smoothedVel = movingAverage(velocities, 5);
  const yPositions = wristPositions.map((p) => p.y);
  const smoothedY = movingAverage(yPositions, 5);

  // Adaptive threshold from the first 10 frames (should be address/setup)
  const initialFrames = Math.min(10, Math.floor(poses.length * 0.15));
  const initialVels = smoothedVel.slice(0, initialFrames);
  const velThreshold = Math.max(
    standardDeviation(initialVels) * 2.5,
    0.005
  );

  const phases = {};
  let currentPhase = 0; // index into PHASE_NAMES
  let phaseStartIdx = 0;

  // Find velocity peak for impact detection
  let peakVelIdx = 0;
  let peakVel = 0;
  for (let i = 0; i < smoothedVel.length; i++) {
    if (smoothedVel[i] > peakVel) {
      peakVel = smoothedVel[i];
      peakVelIdx = i;
    }
  }

  // Find Y minimum (top of backswing — highest point, lowest Y in world coords)
  let minYIdx = 0;
  let minY = Infinity;
  // Only search up to the velocity peak (top of backswing must be before impact)
  const searchEnd = Math.min(peakVelIdx, poses.length - 1);
  for (let i = 0; i <= searchEnd; i++) {
    if (smoothedY[i] < minY) {
      minY = smoothedY[i];
      minYIdx = i;
    }
  }

  // Find swing start (velocity exceeds threshold)
  let swingStartIdx = 0;
  for (let i = 0; i < smoothedVel.length; i++) {
    if (smoothedVel[i] > velThreshold) {
      swingStartIdx = i;
      break;
    }
  }

  // ADDRESS: frame 0 to swing start
  phases.address = { start: 0, end: Math.max(0, swingStartIdx - 1) };

  // BACKSWING: swing start to top of backswing
  const backswingEnd = Math.max(swingStartIdx, minYIdx);
  phases.backswing = { start: swingStartIdx, end: backswingEnd };

  // TOP OF BACKSWING: a few frames around the minimum Y
  const topWindow = Math.max(2, Math.floor(poses.length * 0.05));
  const topStart = Math.max(backswingEnd, minYIdx - topWindow);
  const topEnd = Math.min(poses.length - 1, minYIdx + topWindow);
  phases.topOfBackswing = { start: topStart, end: topEnd };

  // DOWNSWING: after top to just before peak velocity
  const downswingStart = topEnd + 1;
  const downswingEnd = Math.max(downswingStart, peakVelIdx - 1);
  phases.downswing = {
    start: Math.min(downswingStart, poses.length - 1),
    end: Math.min(downswingEnd, poses.length - 1),
  };

  // IMPACT: around the peak velocity
  const impactWindow = Math.max(2, Math.floor(poses.length * 0.03));
  const impactStart = Math.max(downswingEnd, peakVelIdx - impactWindow);
  const impactEnd = Math.min(poses.length - 1, peakVelIdx + impactWindow);
  phases.impact = { start: impactStart, end: impactEnd };

  // FOLLOW THROUGH: after impact to end
  const followStart = Math.min(impactEnd + 1, poses.length - 1);
  phases.followThrough = { start: followStart, end: poses.length - 1 };

  // Validate: ensure no negative-length phases
  for (const name of PHASE_NAMES) {
    if (!phases[name] || phases[name].start > phases[name].end) {
      phases[name] = phases[name] || { start: 0, end: 0 };
      if (phases[name].start > phases[name].end) {
        phases[name].end = phases[name].start;
      }
    }
  }

  return { phases, leadWristSide };
}

function createSinglePhase(poses) {
  const len = poses.length;
  const sixth = Math.floor(len / 6);
  return {
    address: { start: 0, end: sixth - 1 },
    backswing: { start: sixth, end: sixth * 2 - 1 },
    topOfBackswing: { start: sixth * 2, end: sixth * 3 - 1 },
    downswing: { start: sixth * 3, end: sixth * 4 - 1 },
    impact: { start: sixth * 4, end: sixth * 5 - 1 },
    followThrough: { start: sixth * 5, end: len - 1 },
  };
}
