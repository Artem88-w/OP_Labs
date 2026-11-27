'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { max } = require('./6-max.js');

test('max: finds the largest number in a matrix', () => {
  assert.equal(max([[1, 2, 3], [4, 5, 6], [7, 8, 9]]), 9);
});

test('max: works when all numbers are negative', () => {
  assert.equal(max([[-8, -2], [-4, -9]]), -2);
});

test('max: handles rows of different lengths', () => {
  assert.equal(max([[], [3], [2, 12], [], [7, 8, 9]]), 12);
});

test('max: returns negative infinity when there are no elements', () => {
  assert.equal(max([]), -Infinity);
  assert.equal(max([[], []]), -Infinity);
});
