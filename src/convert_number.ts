type RomanDigit = 'I' | 'V' | 'X' | 'L' | 'C' | 'D' | 'M';

const ROMAN_VALUES: Readonly<Record<RomanDigit, number>> = {
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1000,
} as const;

export function convert_number(roman: string): string {
  const normalized = roman.trim().toUpperCase();

  if (normalized.length === 0) {
    throw new Error("La cadena de número romano no puede estar vacía");
  }

  const result = calculateRomanValue(normalized);
  return String(result);
}

function calculateRomanValue(roman: string): number {
  let total = 0;

  for (let i = 0; i < roman.length; i++) {
    const currentChar = roman.charAt(i);
    const nextChar = roman.charAt(i + 1);

    const current = getRomanDigitValue(currentChar);
    const next = nextChar ? getRomanDigitValue(nextChar) : 0;

    total += next > current ? -current : current;
  }

  return total;
}

function getRomanDigitValue(char: string): number {
  if (char === '') return 0;

  const value = ROMAN_VALUES[char as RomanDigit];

  if (value === undefined) {
    throw new Error(`Símbolo romano inválido: ${char}`);
  }

  return value;
}