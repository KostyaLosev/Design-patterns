
import { validateLineTokens } from '../src/validators/lineValidator';

describe('Line validator', () => {
  test('valid and invalid tokens', () => {
    expect(() => validateLineTokens(['t1','1','2','3','4','5','6'])).not.toThrow();
    expect(() => validateLineTokens(['bad','1','2','x'])).toThrow();
    expect(() => validateLineTokens(['short'])).toThrow();
  });
});
