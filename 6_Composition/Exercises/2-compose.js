'use strict';

const compose = (...functions) => {
  const handlers = [];

  const composed = (input) => {
    try {
      return functions.reduceRight((value, fn) => fn(value), input);
    } catch (error) {
      for (const handler of handlers.slice()) {
        handler(error);
      }
      return undefined;
    }
  };

  composed.on = (event, handler) => {
    if (event === 'error') {
      handlers.push(handler);
    }
    return composed;
  };

  return composed;
};

module.exports = { compose };
