function validate(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Arguments must be numbers');
  }
}

export function sum(a, b) {
  validate(a, b);
  return a + b;
}

export function multiply(a, b) {
  validate(a, b);
  return a * b;
}

export function divide(a, b) {
  validate(a, b);
  if (b === 0) {
    throw new Error('Cannot divide by zero');
  }
  return a / b;
}
