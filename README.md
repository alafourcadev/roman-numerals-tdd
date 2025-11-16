# 🧪 Ejercicio TDD: Función `convert_number()` (TypeScript + Jest)

## 📘 Descripción del Proyecto

Este proyecto implementa la función **`convert_number(n)`**, encargada
de convertir números romanos en números arábigos.\
El desarrollo se realizó aplicando estrictamente la metodología
**Test-Driven Development (TDD)**, siguiendo los ciclos:

**RED → GREEN → REFACTOR**

Cada commit en este repositorio representa un paso claro dentro del
proceso TDD.

------------------------------------------------------------------------

## 🎯 Objetivo

Dada una cadena que representa un número romano (por ejemplo `"XX"`), la
función debe devolver su valor arábigo como cadena:

``` ts
convert_number("XX"); // "20"
```

------------------------------------------------------------------------

# 🔄 Metodología TDD Aplicada

El proceso seguido fue el siguiente:

------------------------------------------------------------------------

## ✔️ Paso 1 -- RED

Se creó el primer caso de prueba para el escenario más simple:

    III → "3"

El test falló, ya que la función no estaba implementada.\
Esto valida que la prueba está bien escrita y que estamos realmente
iniciando en RED.

------------------------------------------------------------------------

## ✔️ Paso 2 -- GREEN

Se implementó la solución mínima para que la prueba pasara.\
En esta fase, la función únicamente soportaba `"III"`.

------------------------------------------------------------------------

## ✔️ Paso 3 -- RED (ciclo 2)

Se añadieron nuevos casos de prueba para ampliar el alcance:

-   `I → 1`
-   `V → 5`
-   `X → 10`
-   `XX → 20`
-   `IV → 4`
-   `IX → 9`
-   `MCMXCIV → 1994`

Dado que la función aún no soportaba estos valores, los nuevos tests
fallaron.

------------------------------------------------------------------------

## ✔️ Paso 4 -- GREEN + REFACTOR

Se implementó el algoritmo general para convertir números romanos a
arábigos, aplicando:

-   suma de valores,
-   regla de resta (IV, IX, XL, XC, CM, etc.),
-   manejo de casos complejos como MCMXCIV.

Finalmente, se realizó un pequeño **refactor**, dejando la función
limpia y mantenible.

**Todos los tests pasan con la implementación final.**

------------------------------------------------------------------------

# 🧠 Implementación Final (`convert_number.ts`)

``` ts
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
```

------------------------------------------------------------------------

# 🧪 Pruebas Unitarias (`convert_number.test.ts`)

``` ts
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
```

------------------------------------------------------------------------

# ▶️ Cómo Ejecutar el Proyecto

### Instalar dependencias:

``` bash
npm install
```

### Ejecutar las pruebas unitarias:

``` bash
npm test
```

------------------------------------------------------------------------

# 📝 Conclusión

Este proyecto demuestra un ciclo completo de **Test-Driven
Development**, donde:

-   se definieron primero las pruebas,
-   luego se implementó solo lo necesario para que pasaran,
-   se añadieron más casos que rompían la implementación,
-   y se finalizó con una solución robusta acompañada de refactor.

El flujo TDD quedó documentado claramente en el historial de commits del
repositorio.

