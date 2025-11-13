"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const PyramidEntity_1 = require("../src/entities/PyramidEntity");
const Point_1 = require("../src/entities/Point");
const PyramidService_1 = require("../src/services/PyramidService");
describe('PyramidService', () => {
    test('volume and surface area', () => {
        const pyr = new PyramidEntity_1.PyramidEntity('p1', new Point_1.Point(0, 0, 0), new Point_1.Point(1, 0, 0), new Point_1.Point(0, 1, 0), new Point_1.Point(0, 0, 1));
        const vol = PyramidService_1.PyramidService.volume(pyr);
        const sa = PyramidService_1.PyramidService.surfaceArea(pyr);
        expect(vol).toBeCloseTo(1 / 6); // tetrahedron with unit orthogonal legs
        expect(sa).toBeGreaterThan(0);
        // multiple expects
        expect(PyramidService_1.PyramidService.isBaseOnPlane(pyr, 'xy')).toBe(true);
        const ratio = PyramidService_1.PyramidService.volumeRatioByPlane(pyr, 'z', 0.5);
        expect(ratio.total).toBeGreaterThan(0);
        expect(ratio.part).toBeGreaterThanOrEqual(0);
    });
});
//# sourceMappingURL=pyramidService.test.js.map