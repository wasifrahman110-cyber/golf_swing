import { LANDMARK as L } from '../utils/landmarks';

export const JOINT_ANGLES = {
  leftElbow: {
    label: 'Left Elbow',
    landmarks: [L.LEFT_SHOULDER, L.LEFT_ELBOW, L.LEFT_WRIST],
    type: 'vertex',
    relatedLandmarks: [L.LEFT_SHOULDER, L.LEFT_ELBOW, L.LEFT_WRIST],
    phaseRelevance: {
      address: 0.6, backswing: 1.0, topOfBackswing: 1.0,
      downswing: 0.8, impact: 1.0, followThrough: 0.6,
    },
  },
  rightElbow: {
    label: 'Right Elbow',
    landmarks: [L.RIGHT_SHOULDER, L.RIGHT_ELBOW, L.RIGHT_WRIST],
    type: 'vertex',
    relatedLandmarks: [L.RIGHT_SHOULDER, L.RIGHT_ELBOW, L.RIGHT_WRIST],
    phaseRelevance: {
      address: 0.6, backswing: 1.0, topOfBackswing: 1.0,
      downswing: 0.8, impact: 1.0, followThrough: 0.6,
    },
  },
  leftKnee: {
    label: 'Left Knee',
    landmarks: [L.LEFT_HIP, L.LEFT_KNEE, L.LEFT_ANKLE],
    type: 'vertex',
    relatedLandmarks: [L.LEFT_HIP, L.LEFT_KNEE, L.LEFT_ANKLE],
    phaseRelevance: {
      address: 1.0, backswing: 0.8, topOfBackswing: 0.7,
      downswing: 0.9, impact: 1.0, followThrough: 0.6,
    },
  },
  rightKnee: {
    label: 'Right Knee',
    landmarks: [L.RIGHT_HIP, L.RIGHT_KNEE, L.RIGHT_ANKLE],
    type: 'vertex',
    relatedLandmarks: [L.RIGHT_HIP, L.RIGHT_KNEE, L.RIGHT_ANKLE],
    phaseRelevance: {
      address: 1.0, backswing: 0.8, topOfBackswing: 0.7,
      downswing: 0.9, impact: 1.0, followThrough: 0.6,
    },
  },
  spineAngle: {
    label: 'Spine Angle',
    landmarks: [L.LEFT_HIP, L.RIGHT_HIP, L.LEFT_SHOULDER, L.RIGHT_SHOULDER],
    type: 'midpoint-vertical',
    relatedLandmarks: [L.LEFT_HIP, L.RIGHT_HIP, L.LEFT_SHOULDER, L.RIGHT_SHOULDER],
    phaseRelevance: {
      address: 1.0, backswing: 1.0, topOfBackswing: 0.9,
      downswing: 1.0, impact: 1.0, followThrough: 0.7,
    },
  },
  hipRotation: {
    label: 'Hip Rotation',
    landmarks: [L.LEFT_HIP, L.RIGHT_HIP],
    type: 'rotation-xz',
    relatedLandmarks: [L.LEFT_HIP, L.RIGHT_HIP],
    phaseRelevance: {
      address: 0.5, backswing: 1.0, topOfBackswing: 1.0,
      downswing: 1.0, impact: 1.0, followThrough: 0.8,
    },
  },
  shoulderRotation: {
    label: 'Shoulder Turn',
    landmarks: [L.LEFT_SHOULDER, L.RIGHT_SHOULDER],
    type: 'rotation-xz',
    relatedLandmarks: [L.LEFT_SHOULDER, L.RIGHT_SHOULDER],
    phaseRelevance: {
      address: 0.5, backswing: 1.0, topOfBackswing: 1.0,
      downswing: 1.0, impact: 0.8, followThrough: 0.7,
    },
  },
  headStability: {
    label: 'Head Position',
    landmarks: [L.NOSE, L.LEFT_HIP, L.RIGHT_HIP],
    type: 'position-relative',
    relatedLandmarks: [L.NOSE, L.LEFT_EAR, L.RIGHT_EAR],
    phaseRelevance: {
      address: 0.5, backswing: 1.0, topOfBackswing: 0.8,
      downswing: 1.0, impact: 1.0, followThrough: 0.5,
    },
  },
  weightDistribution: {
    label: 'Weight Distribution',
    landmarks: [L.LEFT_HIP, L.RIGHT_HIP, L.LEFT_ANKLE, L.RIGHT_ANKLE],
    type: 'weight-balance',
    relatedLandmarks: [L.LEFT_HIP, L.RIGHT_HIP, L.LEFT_ANKLE, L.RIGHT_ANKLE],
    phaseRelevance: {
      address: 0.8, backswing: 1.0, topOfBackswing: 0.9,
      downswing: 1.0, impact: 1.0, followThrough: 1.0,
    },
  },
};
