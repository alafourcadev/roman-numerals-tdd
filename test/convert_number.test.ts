import { convert_number } from "../src/convert_number";

describe("convert_number - Romanos a Arábigos", () => {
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

    describe('validaciones', () => {
        it('lanza error con cadena vacía', () => {
            expect(() => convert_number("")).toThrow("vacía");
        });

        it('lanza error con espacios solamente', () => {
            expect(() => convert_number("   ")).toThrow("vacía");
        });

        it('lanza error con caracteres inválidos', () => {
            expect(() => convert_number("ABC")).toThrow("inválido");
        });

        it('lanza error con números mezclados', () => {
            expect(() => convert_number("X1V")).toThrow("inválido");
        });
    });

    describe('manejo de espacios y mayúsculas', () => {
        it('maneja espacios al inicio y final', () => {
            expect(convert_number("  IV  ")).toBe("4");
        });

        it('convierte minúsculas a mayúsculas', () => {
            expect(convert_number("xii")).toBe("12");
        });

        it('maneja mezcla de mayúsculas y minúsculas', () => {
            expect(convert_number("McmXcIv")).toBe("1994");
        });
    });

    describe('casos complejos', () => {
        it('convierte LVIII en "58"', () => {
            expect(convert_number("LVIII")).toBe("58");
        });

        it('convierte MMXXIV en "2024"', () => {
            expect(convert_number("MMXXIV")).toBe("2024");
        });

        it('convierte XL en "40"', () => {
            expect(convert_number("XL")).toBe("40");
        });

        it('convierte XC en "90"', () => {
            expect(convert_number("XC")).toBe("90");
        });

        it('convierte CD en "400"', () => {
            expect(convert_number("CD")).toBe("400");
        });

        it('convierte CM en "900"', () => {
            expect(convert_number("CM")).toBe("900");
        });
    });
});