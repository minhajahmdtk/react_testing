const getAge=require('./age')

test('age less than 18', () => {
  expect(getAge(15)).toBe('minor');
});