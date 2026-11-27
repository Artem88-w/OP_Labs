'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { runInNewContext } = require('node:vm');
const { contract } = require('./3-wrapper.js');

test('contract: accepts the numeric and string examples', () => {
  const add = contract((a, b) => a + b, Number, Number, Number);
  const concat = contract((a, b) => a + b, String, String, String);

  assert.equal(add(2, 3), 5);
  assert.equal(concat('Hello ', 'world!'), 'Hello world!');
});

test('contract: rejects wrong argument types before invoking the function', () => {
  const wrapped = contract(() => assert.fail('Unexpected call'), Number, Number);

  assert.throws(() => wrapped('2'), TypeError);
  assert.throws(() => wrapped(), TypeError);
  assert.throws(() => wrapped(2, 3), TypeError);
});

test('contract: rejects an invalid result type', () => {
  const wrapped = contract((value) => String(value), Number, Number);
  assert.throws(() => wrapped(2), TypeError);
});

test('contract: preserves the receiver and supports class instances', () => {
  class Box {
    constructor(value) {
      this.value = value;
    }
  }

  const object = {
    factor: 2,
    scale: contract(function (box) {
      return new Box(box.value * this.factor);
    }, Box, Box),
  };

  assert.deepEqual(object.scale(new Box(4)), new Box(8));
  assert.throws(() => object.scale({ value: 4 }), TypeError);
});

test('contract: recognizes primitive constructors across VM contexts', () => {
  const foreignNumber = runInNewContext('Number');
  const increment = contract((value) => value + 1, foreignNumber, foreignNumber);
  assert.equal(increment(4), 5);
  assert.throws(() => increment('4'), TypeError);
});
