
import { TriangleEntity } from '../entities/TriangleEntity';
import { distance, triangleArea2D } from './geometry';

export class TriangleService {
  static perimeter(tri: TriangleEntity): number {
    const ab = distance(tri.a, tri.b);
    const bc = distance(tri.b, tri.c);
    const ca = distance(tri.c, tri.a);
    return ab + bc + ca;
  }

  static area(tri: TriangleEntity): number {
    return triangleArea2D(tri.a, tri.b, tri.c);
  }

  static isCollinear(tri: TriangleEntity): boolean {
    return TriangleService.area(tri) === 0;
  }

  static isRight(tri: TriangleEntity): boolean {
    const sides = [
      distance(tri.a, tri.b),
      distance(tri.b, tri.c),
      distance(tri.c, tri.a),
    ].sort((x, y) => x - y);
    const tol = 1e-6;
    return Math.abs(sides[0]*sides[0] + sides[1]*sides[1] - sides[2]*sides[2]) < tol;
  }

  static isIsosceles(tri: TriangleEntity): boolean {
    const ab = distance(tri.a, tri.b);
    const bc = distance(tri.b, tri.c);
    const ca = distance(tri.c, tri.a);
    const tol = 1e-6;
    return Math.abs(ab - bc) < tol || Math.abs(bc - ca) < tol || Math.abs(ca - ab) < tol;
  }

  static isEquilateral(tri: TriangleEntity): boolean {
    const ab = distance(tri.a, tri.b);
    const bc = distance(tri.b, tri.c);
    const ca = distance(tri.c, tri.a);
    const tol = 1e-6;
    return Math.abs(ab - bc) < tol && Math.abs(bc - ca) < tol;
  }

  static angleType(tri: TriangleEntity): 'acute'|'right'|'obtuse' {
    const sides = [
      distance(tri.a, tri.b),
      distance(tri.b, tri.c),
      distance(tri.c, tri.a),
    ].sort((x, y) => x - y);
    const [a, b, c] = sides;
    const lhs = a*a + b*b;
    const rhs = c*c;
    const tol = 1e-6;
    if (Math.abs(lhs - rhs) < tol) return 'right';
    if (lhs > rhs) return 'acute';
    return 'obtuse';
  }
}
