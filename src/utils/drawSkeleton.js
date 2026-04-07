import { SKELETON_CONNECTIONS } from '../constants/skeletonConnections';
import { JOINT_ANGLES } from '../constants/jointDefinitions';
import { SCORE_LEVEL_COLORS } from '../constants/scoreThresholds';

const LANDMARK_TO_JOINT = {};
for (const [jointName, joint] of Object.entries(JOINT_ANGLES)) {
  for (const lmIdx of joint.relatedLandmarks) {
    if (!LANDMARK_TO_JOINT[lmIdx]) LANDMARK_TO_JOINT[lmIdx] = [];
    LANDMARK_TO_JOINT[lmIdx].push(jointName);
  }
}

function getJointColor(landmarkIdx, flags) {
  if (!flags || Object.keys(flags).length === 0) return '#22c55e';

  const jointNames = LANDMARK_TO_JOINT[landmarkIdx];
  if (!jointNames) return '#22c55e';

  let worstLevel = 'good';
  for (const jn of jointNames) {
    const level = flags[jn];
    if (level === 'bad') return SCORE_LEVEL_COLORS.bad;
    if (level === 'warning') worstLevel = 'warning';
  }

  return SCORE_LEVEL_COLORS[worstLevel];
}

function getBoneColor(idxA, idxB, flags) {
  if (!flags || Object.keys(flags).length === 0) return 'rgba(34, 197, 94, 0.6)';

  const colorA = getJointColor(idxA, flags);
  const colorB = getJointColor(idxB, flags);

  if (colorA === SCORE_LEVEL_COLORS.bad || colorB === SCORE_LEVEL_COLORS.bad) {
    return 'rgba(239, 68, 68, 0.7)';
  }
  if (colorA === SCORE_LEVEL_COLORS.warning || colorB === SCORE_LEVEL_COLORS.warning) {
    return 'rgba(234, 179, 8, 0.6)';
  }
  return 'rgba(34, 197, 94, 0.6)';
}

export function drawSkeleton(ctx, landmarks, width, height, flags = {}, offsetX = 0, offsetY = 0) {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  // Draw bones
  ctx.lineCap = 'round';
  for (const [i, j] of SKELETON_CONNECTIONS) {
    const a = landmarks[i];
    const b = landmarks[j];
    if (!a || !b) continue;
    const visA = a.visibility ?? 1;
    const visB = b.visibility ?? 1;
    if (visA < 0.5 || visB < 0.5) continue;

    ctx.beginPath();
    ctx.moveTo(offsetX + a.x * width, offsetY + a.y * height);
    ctx.lineTo(offsetX + b.x * width, offsetY + b.y * height);
    ctx.strokeStyle = getBoneColor(i, j, flags);
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  // Draw joints
  for (let i = 0; i < landmarks.length; i++) {
    const lm = landmarks[i];
    if (!lm) continue;
    const vis = lm.visibility ?? 1;
    if (vis < 0.5) continue;

    ctx.beginPath();
    ctx.arc(offsetX + lm.x * width, offsetY + lm.y * height, 5, 0, 2 * Math.PI);
    ctx.fillStyle = getJointColor(i, flags);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(offsetX + lm.x * width, offsetY + lm.y * height, 5, 0, 2 * Math.PI);
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}
