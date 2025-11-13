import { readShapesFromFile } from './io/FileReader';
import { logger } from './logger/logger';

function main(): void {
  try {
    const shapes = readShapesFromFile('data/shapes.txt');
    logger.info({ msg: 'Shapes parsed', count: shapes.length });
  } catch (err) {
    logger.error({ msg: 'Fatal error', err: (err as Error).message });
  }
}

main();
