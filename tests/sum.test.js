import { sum, multiply, divide } from '../src/sum';

describe('Math functions', () => {
  describe('sum', () => {
    test('adds 1 + 2 to equal 3', () => {
      expect(sum(1, 2)).toBe(3);
    });
    test('adds negative numbers', () => {
      expect(sum(-1, -2)).toBe(-3);
    });
    test('throws when argument is not a number', () => {
      expect(() => sum('1', 2)).toThrow(TypeError);
    });
  });

  describe('multiply', () => {
    test('multiplies 2 * 3 to equal 6', () => {
      expect(multiply(2, 3)).toBe(6);
    });
    test('multiplies by zero to equal 0', () => {
      expect(multiply(5, 0)).toBe(0);
    });
  });

  describe('divide', () => {
    test('divides 6 / 3 to equal 2', () => {
      expect(divide(6, 3)).toBe(2);
    });
    test('divides with decimal result', () => {
      expect(divide(1, 3)).toBeCloseTo(0.333);
    });
    test('throws when dividing by zero', () => {
      expect(() => divide(1, 0)).toThrow('Cannot divide by zero');
    });
  });
});
