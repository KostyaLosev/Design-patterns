import fs from 'fs';
import path from 'path';
import { logger } from '../logger/logger';
import { ShapeFactory } from '../factory/ShapeFactory';
import { ShapeEntity } from '../factory/ShapeFactory';


export function readShapesFromFile(relPath: string): ShapeEntity[] {
  const full = path.join(process.cwd(), relPath);
  const content = fs.readFileSync(full, { encoding: 'utf-8' });
  const lines = content.split(/\r?\n/).filter(Boolean);
  const results: ShapeEntity[] = [];
  for (const line of lines) {
    try {
      const shape = ShapeFactory.createFromLine(line);
      results.push(shape);
    } catch (err) {
      logger.warn({ msg: 'Skipping invalid line', line, err: (err as Error).message });
    }
  }
  return results;
}
