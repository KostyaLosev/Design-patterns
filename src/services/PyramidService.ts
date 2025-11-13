
import { PyramidEntity } from '../entities/PyramidEntity';
import { distance, triangleArea2D } from './geometry';
import { Point } from '../entities/Point';

export class PyramidService {
  static volume(pyr: PyramidEntity): number {
    const a = pyr.a;
    const b = pyr.b;
    const c = pyr.c;
    const d = pyr.apex;
    const ba = {x: b.x - a.x, y: b.y - a.y, z: b.z - a.z};
    const ca = {x: c.x - a.x, y: c.y - a.y, z: c.z - a.z};
    const da = {x: d.x - a.x, y: d.y - a.y, z: d.z - a.z};
    const cross = {
      x: ca.y*da.z - ca.z*da.y,
      y: ca.z*da.x - ca.x*da.z,
      z: ca.x*da.y - ca.y*da.x,
    };
    const dot = ba.x*cross.x + ba.y*cross.y + ba.z*cross.z;
    return Math.abs(dot) / 6;
  }

  static surfaceArea(pyr: PyramidEntity): number {
    const base = triangleArea2D(pyr.a, pyr.b, pyr.c);
    const face = (p1: Point, p2: Point, p3: Point) => {
      const s1 = distance(p1, p2);
      const s2 = distance(p2, p3);
      const s3 = distance(p3, p1);
      const s = (s1 + s2 + s3)/2;
      return Math.sqrt(Math.max(0, s*(s - s1)*(s - s2)*(s - s3)));
    };
    const area1 = face(pyr.a, pyr.b, pyr.apex);
    const area2 = face(pyr.b, pyr.c, pyr.apex);
    const area3 = face(pyr.c, pyr.a, pyr.apex);
    return base + area1 + area2 + area3;
  }

  static isBaseOnPlane(pyr: PyramidEntity, plane: 'xy'|'yz'|'xz'): boolean {
    if (plane === 'xy') {
      return pyr.a.z === 0 && pyr.b.z === 0 && pyr.c.z === 0;
    }
    if (plane === 'yz') {
      return pyr.a.x === 0 && pyr.b.x === 0 && pyr.c.x === 0;
    }
    return pyr.a.y === 0 && pyr.b.y === 0 && pyr.c.y === 0;
  }

  static volumeRatioByPlane(pyr: PyramidEntity, axis: 'x'|'y'|'z', coord: number): {part: number, total: number} {
    const total = PyramidService.volume(pyr);
    const pts = [pyr.a, pyr.b, pyr.c, pyr.apex];
    const signs = pts.map(p => {
      if (axis === 'x') return p.x - coord;
      if (axis === 'y') return p.y - coord;
      return p.z - coord;
    });
    const allNonPos = signs.every(s => s <= 0);
    if (allNonPos) return {part: 0, total};
    const allNonNeg = signs.every(s => s >= 0);
    if (allNonNeg) return {part: total, total};
    return {part: total/2, total};
  }
}
