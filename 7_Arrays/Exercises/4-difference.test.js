'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { difference } = require('./4-difference.js');

test('difference: returns numbers missing from the second array', () => {
  assert.deepEqual(difference([7, -2, 10, 5, 0], [0, 10]), [7, -2, 5]);
});

test('difference: preserves order and leaves the inputs intact', () => {
  const first = ['Beijing', 'Kyiv'];
  const second = ['Kyiv', 'London', 'Baghdad'];
  assert.deepEqual(difference(first, second), ['Beijing']);
  assert.deepEqual(first, ['Beijing', 'Kyiv']);
  assert.deepEqual(second, ['Kyiv', 'London', 'Baghdad']);
});

test('difference: preserves allowed duplicates and handles empty arrays', () => {
  assert.deepEqual(difference([4, 1, 4, 3], [1]), [4, 4, 3]);
  const first = [1];
  const result = difference(first, []);
  assert.deepEqual(difference([], first), []);
  assert.deepEqual(result, [1]);
  assert.notStrictEqual(result, first);
});
