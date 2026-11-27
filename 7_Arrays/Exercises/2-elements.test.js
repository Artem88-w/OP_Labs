'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { removeElements } = require('./2-elements.js');

test('removeElements: removes several numbers in place', () => {
  const numbers = [1, 2, 3, 4, 5, 6, 7];
  removeElements(numbers, 5, 1, 6);
  assert.deepEqual(numbers, [2, 3, 4, 7]);
});

test('removeElements: removes strings and ignores missing values', () => {
  const cities = ['Kyiv', 'Beijing', 'Lima', 'Kharkiv'];
  removeElements(cities, 'Lima', 'Berlin', 'Kyiv');
  assert.deepEqual(cities, ['Beijing', 'Kharkiv']);
});

test('removeElements: removes one occurrence per requested item', () => {
  const numbers = [2, 1, 2, 2, 3];
  removeElements(numbers, 2, 2);
  removeElements(numbers);
  assert.deepEqual(numbers, [1, 2, 3]);
});
