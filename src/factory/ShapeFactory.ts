
import { Point } from '../entities/Point';
import { TriangleEntity } from '../entities/TriangleEntity';
import { PyramidEntity } from '../entities/PyramidEntity';
import { ValidationError } from '../errors/ValidationError';
import { NUMBER_REGEX } from '../constants/regex';

export type ShapeEntity = TriangleEntity | PyramidEntity;

export class ShapeFactory {
  static createFromLine(line: string): ShapeEntity {
    const tokens = line.trim().split(/\s+/);
    if (tokens.length < 7) {
      throw new ValidationError('Not enough tokens to create a shape');
    }
    const id = tokens[0];
    const nums = tokens.slice(1);
    if (!nums.every(n => NUMBER_REGEX.test(n))) {
      throw new ValidationError('Invalid numeric token');
    }
    const numbers = nums.map(Number);
    if (numbers.length === 6) {
      const [x1, y1, x2, y2, x3, y3] = numbers;
      return new TriangleEntity(id, new Point(x1, y1, 0), new Point(x2, y2, 0), new Point(x3, y3, 0));
    }
    if (numbers.length === 9) {
      const [x1, y1, x2, y2, x3, y3, xa, ya, za] = numbers;
      return new PyramidEntity(id, new Point(x1, y1, 0), new Point(x2, y2, 0), new Point(x3, y3, 0), new Point(xa, ya, za));
    }
    throw new ValidationError('Unsupported number of numeric parameters');
  }
}
