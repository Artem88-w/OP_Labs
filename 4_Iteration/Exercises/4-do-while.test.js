'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { sum } = require('./4-do-while.js');

test('sum: adds positive numbers', () => {
  assert.equal(sum(1, 2, 3), 6);
});

test('sum: handles a single zero', () => {
  assert.equal(sum(0), 0);
});

test('sum: returns zero for empty input', () => {
  assert.equal(sum(), 0);
});

test('sum: handles negative numbers', () => {
  assert.equal(sum(1, -1, 1), 1);
  assert.equal(sum(10, -1, -1, -1), 7);
});

test('sum: handles fractions', () => {
  assert.equal(sum(1.5, -0.25, 3), 4.25);
});

