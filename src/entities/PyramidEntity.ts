import { Point } from './Point';

export class PyramidEntity {
  public readonly id: string;
  public readonly a: Point;
  public readonly b: Point;
  public readonly c: Point;
  public readonly apex: Point;

  constructor(id: string, a: Point, b: Point, c: Point, apex: Point) {
    this.id = id;
    this.a = a;
    this.b = b;
    this.c = c;
    this.apex = apex;
  }
}
