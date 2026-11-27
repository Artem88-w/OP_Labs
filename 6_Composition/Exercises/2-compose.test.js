'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { compose } = require('./2-compose.js');

test('compose: applies functions from right to left', () => {
  const inc = (value) => value + 1;
  const twice = (value) => value * 2;
  const cube = (value) => value ** 3;

  assert.equal(compose(inc, twice, cube)(5), 251);
});

test('compose: reports the error and skips remaining functions', () => {
  const error = new Error('Step failed');
  const events = [];
  const composed = compose(
    () => { events.push('skipped'); },
    () => { throw error; },
    (value) => value * 2,
  );

  composed.on('error', (caught) => events.push(caught));
  composed.on('error', () => events.push('second handler'));

  assert.equal(composed(5), undefined);
  assert.deepEqual(events, [error, 'second handler']);
});

test('compose: suppresses errors without a subscriber', () => {
  const composed = compose(() => { throw new Error('Step failed'); });
  assert.equal(composed(5), undefined);
});

test('compose: an empty composition returns its input', () => {
  assert.equal(compose()(5), 5);
});
