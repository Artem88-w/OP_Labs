'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { pipe } = require('./1-pipe.js');

test('pipe: applies functions from left to right', () => {
  const inc = (value) => value + 1;
  const twice = (value) => value * 2;
  const cube = (value) => value ** 3;

  assert.equal(pipe(inc, twice, cube)(5), 1728);
  assert.equal(pipe(inc, inc)(7), 9);
});

test('pipe: rejects a non-function before execution', () => {
  assert.throws(() => pipe((value) => value + 1, 7), TypeError);
});

test('pipe: an empty pipeline returns its input', () => {
  const input = {};
  assert.strictEqual(pipe()(input), input);
});

test('pipe: passes errors from a function to the caller', () => {
  const error = new Error('Step failed');
  const run = pipe(() => { throw error; });

  assert.throws(() => run(5), (caught) => caught === error);
});
