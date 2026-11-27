'use strict';

const pipe = (...functions) => {
  if (functions.some((fn) => typeof fn !== 'function')) {
    throw new TypeError('pipe expects functions');
  }
  return (input) => functions.reduce((value, fn) => fn(value), input);
};

module.exports = { pipe };
