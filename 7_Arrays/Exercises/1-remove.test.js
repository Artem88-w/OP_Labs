'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { removeElement } = require('./1-remove.js');

test('removeElement: removes a number from the original array', () => {
  const numbers = [1, 2, 3, 4, 5, 6, 7];
  removeElement(numbers, 5);
  assert.deepEqual(numbers, [1, 2, 3, 4, 6, 7]);
});

test('removeElement: removes a string and ignores an absent value', () => {
  const cities = ['Kyiv', 'Beijing', 'Lima', 'Kharkiv'];
  removeElement(cities, 'Lima');
  removeElement(cities, 'Berlin');
  assert.deepEqual(cities, ['Kyiv', 'Beijing', 'Kharkiv']);
});

test('removeElement: removes only the first matching element', () => {
  const numbers = [2, 1, 2, 3];
  removeElement(numbers, 2);
  assert.deepEqual(numbers, [1, 2, 3]);
});
