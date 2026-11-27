'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { array } = require('./2-array.js');

test('array: reads inserted elements by index', () => {
  const items = array();
  items.push('first');
  items.push('second');
  items.push('third');

  assert.equal(items(0), 'first');
  assert.equal(items(1), 'second');
  assert.equal(items(2), 'third');
});

test('array: removes items in reverse insertion order', () => {
  const items = array();
  items.push('first');
  items.push('second');
  items.push('third');

  assert.equal(items.pop(), 'third');
  assert.equal(items(2), undefined);
  assert.equal(items.pop(), 'second');
  assert.equal(items.pop(), 'first');
  assert.equal(items.pop(), undefined);
});

test('array: returns undefined when empty', () => {
  const items = array();
  assert.equal(items(0), undefined);
  assert.equal(items.pop(), undefined);
});

test('array: stores each instance independently', () => {
  const first = array();
  const second = array();
  first.push(10);
  second.push(20);

  assert.equal(first.pop(), 10);
  assert.equal(first(0), undefined);
  assert.equal(second(0), 20);
});
