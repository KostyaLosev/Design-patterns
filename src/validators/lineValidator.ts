import { NUMBER_REGEX } from '../constants/regex';
import { ValidationError } from '../errors/ValidationError';

export function validateLineTokens(tokens: string[]): void {
  if (tokens.length < 2) {
    throw new ValidationError('Line too short');
  }
  const nums = tokens.slice(1);
  if (!nums.every(n => NUMBER_REGEX.test(n))) {
    throw new ValidationError('Non-numeric token found');
  }
}
