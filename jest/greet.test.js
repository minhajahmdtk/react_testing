const hello = require('./greet');

test('greet', () => {
  expect(hello('World')).toBe("HeyWorld");
});

test('there is no I in team', () => {
  expect('team').not.toMatch(/I/);
});

test('but there is a "stop" in Christoph', () => {
  expect('Chris').not.toMatch(/stop/);
});
test('compiling android goes as expected', () => {
  expect(() => compileAndroidCode()).toThrow();
  expect(() => compileAndroidCode()).toThrow(Error);
})