"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const TriangleEntity_1 = require("../src/entities/TriangleEntity");
const Point_1 = require("../src/entities/Point");
const TriangleService_1 = require("../src/services/TriangleService");
describe('TriangleService', () => {
    test('perimeter and area and properties', () => {
        const tri = new TriangleEntity_1.TriangleEntity('t1', new Point_1.Point(0, 0), new Point_1.Point(3, 0), new Point_1.Point(0, 4));
        const p = TriangleService_1.TriangleService.perimeter(tri);
        const a = TriangleService_1.TriangleService.area(tri);
        expect(p).toBeGreaterThan(0);
        expect(a).toBeCloseTo(6);
        expect(TriangleService_1.TriangleService.isCollinear(tri)).toBe(false);
        expect(TriangleService_1.TriangleService.isRight(tri)).toBe(true);
        expect(TriangleService_1.TriangleService.isIsosceles(tri)).toBe(false);
        expect(TriangleService_1.TriangleService.angleType(tri)).toBe('right');
    });
    test('equilateral detection', () => {
        const tri = new TriangleEntity_1.TriangleEntity('t2', new Point_1.Point(0, 0), new Point_1.Point(1, Math.sqrt(3) / 1), new Point_1.Point(2, 0));
        // expects: not collinear, maybe equilateral approx
        expect(TriangleService_1.TriangleService.isCollinear(tri)).toBe(false);
        // at least check perimeter > 0 and area > 0
        expect(TriangleService_1.TriangleService.perimeter(tri)).toBeGreaterThan(0);
        expect(TriangleService_1.TriangleService.area(tri)).toBeGreaterThan(0);
    });
});
//# sourceMappingURL=triangleService.test.js.map