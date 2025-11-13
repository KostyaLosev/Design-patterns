import { Point } from './Point';

export class TriangleEntity {
  public readonly id: string;
  public readonly a: Point;
  public readonly b: Point;
  public readonly c: Point;

  constructor(id: string, a: Point, b: Point, c: Point) {
    this.id = id;
    this.a = a;
    this.b = b;
    this.c = c;
  }
}
