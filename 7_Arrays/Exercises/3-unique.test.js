'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { unique } = require('./3-unique.js');

test('unique: keeps the first occurrence of each number', () => {
  assert.deepEqual(unique([2, 1, 1, 3, 2]), [2, 1, 3]);
});

test('unique: preserves string order and returns a fresh array', () => {
  const directions = ['top', 'bottom', 'top', 'left'];
  const result = unique(directions);
  assert.deepEqual(result, ['top', 'bottom', 'left']);
  assert.deepEqual(directions, ['top', 'bottom', 'top', 'left']);
  assert.notStrictEqual(result, directions);
});

test('unique: handles empty arrays and repeated NaN values', () => {
  assert.deepEqual(unique([]), []);
  assert.deepEqual(unique([NaN, NaN, 1]), [NaN, 1]);
});
