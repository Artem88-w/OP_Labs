'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { iterate } = require('./1-callback.js');

test('iterate: passes the key, value and the original object', () => {
  const object = { a: 1, b: 2, c: 3 };
  const calls = [];
  iterate(object, (key, value, original) => {
    assert.strictEqual(original, object);
    calls.push([key, value]);
  });
  assert.deepEqual(calls, [['a', 1], ['b', 2], ['c', 3]]);
});

test('iterate: skips inherited properties', () => {
  const object = Object.create({ inherited: 'skip' });
  object.own = 'keep';
  const keys = [];

  iterate(object, (key) => keys.push(key));
  assert.deepEqual(keys, ['own']);
});

test('iterate: makes no calls for an empty object', () => {
  iterate({}, () => assert.fail('Unexpected callback'));
});
