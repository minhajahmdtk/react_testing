const sum = require('./sum');
const sub=require('./sub')

test('adds 1 + 2 to equal 3', () => {
  expect(sum(1, 2)).toBe(3);
});

test('null', () => {
  const n = null;
  expect(n).toBeNull();
  expect(n).toBeDefined();
  expect(n).not.toBeUndefined();
  expect(n).not.toBeTruthy();
  expect(n).toBeFalsy();
});

test('zero', () => {
  const z = 0;
  expect(z).not.toBeNull();
  expect(z).toBeDefined();
  expect(z).not.toBeUndefined();
  expect(z).not.toBeTruthy();
  expect(z).toBeFalsy();
});

test('subs 4 - 2 to equal 2', () => {
  expect(sub(4, 2)).toBe(2);
});
test('two plus two', () => {
  const value = 2 + 5;
  expect(value).toBeGreaterThan(3);
  expect(value).toBeGreaterThanOrEqual(3.5);
  expect(value).toBeLessThan(8);
  expect(value).toBeLessThanOrEqual(8.5);

  // toBe and toEqual are equivalent for numbers
  expect(value).toBe(7);
  expect(value).toEqual(7);
});

test('adding floating point numbers', () => {
  const value = 0.5 + 0.2;
  //expect(value).toBe(0.3);           This won't work because of rounding error
  expect(value).toBeCloseTo(0.7); // This works.
});