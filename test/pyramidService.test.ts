
import { PyramidEntity } from '../src/entities/PyramidEntity';
import { Point } from '../src/entities/Point';
import { PyramidService } from '../src/services/PyramidService';

describe('PyramidService', () => {
  test('volume and surface area', () => {
    const pyr = new PyramidEntity('p1', new Point(0,0,0), new Point(1,0,0), new Point(0,1,0), new Point(0,0,1));
    const vol = PyramidService.volume(pyr);
    const sa = PyramidService.surfaceArea(pyr);
    expect(vol).toBeCloseTo(1/6); // tetrahedron with unit orthogonal legs
    expect(sa).toBeGreaterThan(0);
    // multiple expects
    expect(PyramidService.isBaseOnPlane(pyr, 'xy')).toBe(true);
    const ratio = PyramidService.volumeRatioByPlane(pyr, 'z', 0.5);
    expect(ratio.total).toBeGreaterThan(0);
    expect(ratio.part).toBeGreaterThanOrEqual(0);
  });
});
