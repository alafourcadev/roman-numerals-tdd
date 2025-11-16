

import { convert_number } from '../src/convert_number';

describe('convert_number - Romanos a Arábigos', () => {
  // Primer caso TDD: III -> "3"
  it('convierte III en "3"', () => {
    const result = convert_number('III');
    expect(result).toBe('3');
  });
});