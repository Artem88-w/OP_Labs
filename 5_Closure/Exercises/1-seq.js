'use strict';

const endsWithNumber = (args) => typeof args.at(-1) === 'number';

const evaluate = (args) => {
  const functions = args.slice(0, -1);
  return functions.reduceRight((value, fn) => fn(value), args.at(-1));
};

const seq = (...args) => endsWithNumber(args)
  ? evaluate(args)
  : (...next) => seq(...args, ...next);

module.exports = { seq };
