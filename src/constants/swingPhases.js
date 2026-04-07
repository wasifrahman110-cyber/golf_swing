export const PHASE_NAMES = [
  'address',
  'backswing',
  'topOfBackswing',
  'downswing',
  'impact',
  'followThrough',
];

export const PHASE_LABELS = {
  address: 'Address',
  backswing: 'Backswing',
  topOfBackswing: 'Top of Backswing',
  downswing: 'Downswing',
  impact: 'Impact',
  followThrough: 'Follow Through',
};

export const PHASE_COLORS = {
  address: '#6366f1',
  backswing: '#8b5cf6',
  topOfBackswing: '#a855f7',
  downswing: '#f97316',
  impact: '#ef4444',
  followThrough: '#22c55e',
};

export const PHASE_WEIGHTS = {
  address: 0.00,
  backswing: 0.20,
  topOfBackswing: 0.20,
  downswing: 0.25,
  impact: 0.30,
  followThrough: 0.05,
};

// Phases that are part of the actual swing motion (used for scoring focus)
export const SWING_PHASES = ['backswing', 'topOfBackswing', 'downswing', 'impact'];
