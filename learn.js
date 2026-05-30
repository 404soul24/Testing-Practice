function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function reverseString(str) {
  return str.split('').reverse().join('');
}

const calculator = {
  add(a, b) {
    return a + b;
  },
  subtract(a, b) {
    return a - b;
  },
  divide(a, b) {
    return a / b;
  },
  multiply(a, b) {
    return a * b;
  },
};

function shiftCharCode(code, shift, baseCode) {
  return ((code - baseCode + shift) % 26) + baseCode;
}

function shiftCharacter(char, shift) {
  const code = char.charCodeAt(0);
  if (code >= 65 && code <= 90) {
    return String.fromCharCode(shiftCharCode(code, shift, 65));
  }
  if (code >= 97 && code <= 122) {
    return String.fromCharCode(shiftCharCode(code, shift, 97));
  }
  return char;
}

function caesarCipher(str, shift) {
  const normalizedShift = shift % 26;
  return str.split('').map(char => shiftCharacter(char, normalizedShift)).join('');
}

function analyzeArray(arr) {
  const length = arr.length;
  if (length === 0) {
    return { average: 0, min: undefined, max: undefined, length: 0 };
  }
  const min = Math.min(...arr);
  const max = Math.max(...arr);
  const sum = arr.reduce((total, current) => total + current, 0);
  const average = sum / length;
  return { average, min, max, length };
}

export { capitalize, reverseString, calculator, caesarCipher, analyzeArray };
