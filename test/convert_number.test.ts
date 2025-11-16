import { convert_number } from "../src/convert_number";

describe("convert_number - Romanos a Arábigos", () => {
  // Caso inicial del primer ciclo TDD
  it('convierte III en "3"', () => {
    expect(convert_number("III")).toBe("3");
  });


  it('convierte I en "1"', () => {
    expect(convert_number("I")).toBe("1");
  });

  it('convierte V en "5"', () => {
    expect(convert_number("V")).toBe("5");
  });

  it('convierte X en "10"', () => {
    expect(convert_number("X")).toBe("10");
  });

  it('convierte XX en "20"', () => {
    expect(convert_number("XX")).toBe("20");
  });

  it('convierte IV en "4"', () => {
    expect(convert_number("IV")).toBe("4");
  });

  it('convierte IX en "9"', () => {
    expect(convert_number("IX")).toBe("9");
  });

  it('convierte MCMXCIV en "1994"', () => {
    expect(convert_number("MCMXCIV")).toBe("1994");
  });
});