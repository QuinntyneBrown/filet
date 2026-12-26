// Traces to: L2-011
import { parseCalculatorField, type FieldKind } from './calculator-input.ts';

const accepts = (kind: FieldKind, text: string) => 'value' in parseCalculatorField(kind, text);

describe('L2-011.3 calculator field limits', () => {
  const limits: [FieldKind, string[], string[]][] = [
    ['price', ['0.01', '10000.00'], ['0.00', '10000.01', '1.999']],
    ['weight', ['1', '100000'], ['0.999', '100000.01']],
    ['count', ['1', '100'], ['0', '101', '1.5']],
    ['yield', ['1', '100'], ['0.999', '100.01']],
  ];

  for (const [kind, inside, outside] of limits) {
    it(`accepts the ${kind} limits and refuses the values just beyond them`, () => {
      for (const text of inside) expect(accepts(kind, text), text).toBe(true);
      for (const text of outside) expect(accepts(kind, text), text).toBe(false);
    });

    it(`ignores a leading dollar sign and surrounding spaces in a ${kind}`, () => {
      expect(accepts(kind, `  $ ${inside[0]}  `)).toBe(true);
    });
  }

  it('reads the typed decimal exactly', () => {
    expect(parseCalculatorField('price', '4.99')).toEqual({ value: { num: 499n, den: 1n } });
    expect(parseCalculatorField('weight', '113.5')).toEqual({ value: { num: 1135n, den: 10n } });
  });

  it('refuses text that is not a plain decimal', () => {
    for (const text of ['', ' ', '.', '-1', '+1', '1e3', '4,99', '1.2.3', 'abc', '<img>']) expect(accepts('price', text), text).toBe(false);
  });
});
