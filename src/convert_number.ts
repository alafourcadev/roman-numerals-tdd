

export function convert_number(roman: string): string {
  if (roman === "III") {
    return "3";
  }
  throw new Error("Número romano no soportado todavía");
}