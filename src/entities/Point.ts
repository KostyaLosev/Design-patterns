export class Point {
  public readonly x: number;
  public readonly y: number;
  public readonly z: number;

  constructor(x = 0, y = 0, z = 0) {
    this.x = x;
    this.y = y;
    this.z = z;
  }
}
