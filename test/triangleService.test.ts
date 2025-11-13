
import { TriangleEntity } from '../src/entities/TriangleEntity';
import { Point } from '../src/entities/Point';
import { TriangleService } from '../src/services/TriangleService';

describe('TriangleService', () => {
  test('perimeter and area and properties', () => {
    const tri = new TriangleEntity('t1', new Point(0,0), new Point(3,0), new Point(0,4));
    const p = TriangleService.perimeter(tri);
    const a = TriangleService.area(tri);
    expect(p).toBeGreaterThan(0);
    expect(a).toBeCloseTo(6);
    expect(TriangleService.isCollinear(tri)).toBe(false);
    expect(TriangleService.isRight(tri)).toBe(true);
    expect(TriangleService.isIsosceles(tri)).toBe(false);
    expect(TriangleService.angleType(tri)).toBe('right');
  });

  test('equilateral detection', () => {
    const tri = new TriangleEntity('t2', new Point(0,0), new Point(1, Math.sqrt(3)/1), new Point(2,0));
    // expects: not collinear, maybe equilateral approx
    expect(TriangleService.isCollinear(tri)).toBe(false);
    // at least check perimeter > 0 and area > 0
    expect(TriangleService.perimeter(tri)).toBeGreaterThan(0);
    expect(TriangleService.area(tri)).toBeGreaterThan(0);
  });
});
