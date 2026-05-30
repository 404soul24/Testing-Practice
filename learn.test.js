import { capitalize, reverseString, calculator, caesarCipher, analyzeArray } from './learn.js';

describe('capitalize', () => {
  test('capitalizes the first character of a string', () => {
    expect(capitalize('hello')).toBe('Hello');
  });

  test('works with a single character', () => {
    expect(capitalize('a')).toBe('A');
  });

  test('does not change already capitalized strings', () => {
    expect(capitalize('Hello')).toBe('Hello');
  });
});

describe('reverseString', () => {
  test('reverses a string', () => {
    expect(reverseString('hello')).toBe('olleh');
  });

  test('reverses a single character', () => {
    expect(reverseString('a')).toBe('a');
  });

  test('reverses a palindrome', () => {
    expect(reverseString('racecar')).toBe('racecar');
  });
});

describe('calculator', () => {
  describe('add', () => {
    test('adds two positive numbers', () => {
      expect(calculator.add(2, 3)).toBe(5);
    });

    test('handles negative numbers', () => {
      expect(calculator.add(-1, -5)).toBe(-6);
    });
  });

  describe('subtract', () => {
    test('subtracts two numbers correctly', () => {
      expect(calculator.subtract(10, 4)).toBe(6);
    });

    test('returns a negative number if subtrahend is larger', () => {
      expect(calculator.subtract(3, 7)).toBe(-4);
    });
  });

  describe('multiply', () => {
    test('multiplies two numbers correctly', () => {
      expect(calculator.multiply(3, 4)).toBe(12);
    });

    test('returns 0 when multiplying by zero', () => {
      expect(calculator.multiply(5, 0)).toBe(0);
    });
  });

  describe('divide', () => {
    test('divides two numbers correctly', () => {
      expect(calculator.divide(12, 3)).toBe(4);
    });

    test('handles floating-point results', () => {
      expect(calculator.divide(1, 3)).toBeCloseTo(0.3333);
    });

    test('returns Infinity when dividing by zero', () => {
      expect(calculator.divide(5, 0)).toBe(Infinity);
    });
  });
});

describe('caesarCipher', () => {
  test('shifts characters by the given factor', () => {
    expect(caesarCipher('abc', 1)).toBe('bcd');
    expect(caesarCipher('hello', 3)).toBe('khoor');
  });

  test('wraps from z to a', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc');
    expect(caesarCipher('XYZ', 3)).toBe('ABC');
  });

  test('preserves original lettercase', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
    expect(caesarCipher('aBcDe', 10)).toBe('kLmNo');
  });

  test('leaves punctuation, spaces, and numbers unchanged', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
    expect(caesarCipher('One, Two, 3!', 5)).toBe('Tsj, Ybt, 3!');
  });

  test('handles large shift factors (> 26)', () => {
    expect(caesarCipher('abc', 29)).toBe('def');
  });
});

describe('analyzeArray', () => {
  test('returns correct average, min, max, and length', () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6,
    });
  });

  test('handles a single-element array', () => {
    expect(analyzeArray([5])).toEqual({
      average: 5,
      min: 5,
      max: 5,
      length: 1,
    });
  });

  test('handles negative numbers', () => {
    expect(analyzeArray([-1, -2, -3, -4])).toEqual({
      average: -2.5,
      min: -4,
      max: -1,
      length: 4,
    });
  });

  test('handles an empty array', () => {
    expect(analyzeArray([])).toEqual({
      average: 0,
      min: undefined,
      max: undefined,
      length: 0,
    });
  });
});
