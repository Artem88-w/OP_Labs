'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { store } = require('./2-closure.js');

test('store: returns a function that reads the stored number', () => {
  const read = store(5);
  assert.equal(typeof read, 'function');
  assert.equal(read(), 5);
});

test('store: keeps values in separate closures', () => {
  const first = store(5);
  const second = store(7);
  assert.equal(second(), 7);
  assert.equal(first(), 5);
});

test('store: can store an object reference or an empty value', () => {
  const object = {};
  assert.strictEqual(store(object)(), object);
  assert.strictEqual(store(undefined)(), undefined);
});
