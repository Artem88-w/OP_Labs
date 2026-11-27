'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { seq } = require('./1-seq.js');

test('seq: evaluates the assignment examples from right to left', () => {
  assert.equal(seq((x) => x + 7)((x) => x * 2)(5), 17);
  assert.equal(seq((x) => x * 2)((x) => x + 7)(5), 24);
  assert.equal(seq((x) => x + 1)((x) => x * 2)((x) => x / 3)((x) => x - 4)(7), 3);
});

test('seq: waits for a number and accepts zero', () => {
  let calls = 0;
  const chain = seq((x) => {
    calls++;
    return x + 7;
  })((x) => x * 2);

  assert.equal(calls, 0);
  assert.equal(chain(0), 7);
  assert.equal(calls, 1);
});

test('seq: accepts several functions in one call', () => {
  assert.equal(seq((x) => x + 7, (x) => x * 2)(5), 17);
  assert.equal(seq((x) => x + 7)((x) => x * 2, 5), 17);
});

test('seq: reuses and branches from the same chain', () => {
  const base = seq((x) => x + 7);
  const doubled = base((x) => x * 2);
  const reduced = base((x) => x - 3);

  assert.equal(doubled(5), 17);
  assert.equal(reduced(5), 9);
  assert.equal(doubled(2), 11);
  assert.equal(base(5), 12);
});

test('seq: returns the number unchanged when the chain has no functions', () => {
  assert.equal(seq(-5), -5);
  assert.equal(seq()(0), 0);
});
