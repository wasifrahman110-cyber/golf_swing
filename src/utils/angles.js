import { subtract, magnitude, dot, angleBetweenVectors } from './vectorMath';

export function angleAtVertex(a, b, c) {
  const ba = subtract(a, b);
  const bc = subtract(c, b);
  const magBA = magnitude(ba);
  const magBC = magnitude(bc);
  if (magBA === 0 || magBC === 0) return 0;
  const cosAngle = dot(ba, bc) / (magBA * magBC);
  return Math.acos(Math.max(-1, Math.min(1, cosAngle))) * (180 / Math.PI);
}

export function angleFromVertical(bottom, top) {
  const segment = subtract(top, bottom);
  const vertical = { x: 0, y: -1, z: 0 };
  return angleBetweenVectors(segment, vertical);
}

export function rotationAngleXZ(a, b) {
  const dx = b.x - a.x;
  const dz = b.z - a.z;
  return Math.atan2(dz, dx) * (180 / Math.PI);
}
