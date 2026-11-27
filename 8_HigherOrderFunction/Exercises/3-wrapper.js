'use strict';

const primitiveTypes = {
  bigint: 'BigInt',
  boolean: 'Boolean',
  number: 'Number',
  string: 'String',
  symbol: 'Symbol',
};

const matchesType = (value, Type) => {
  if (typeof Type !== 'function' || value == null) return false;

  const actual = typeof value;
  if (actual !== 'object' && actual !== 'function') {
    return primitiveTypes[actual] === Type.name;
  }
  if (Type.name === 'Array') return Array.isArray(value);
  if (Type.name === 'Function') return actual === 'function';
  return value instanceof Type;
};

const checkType = (value, Type) => {
  if (!matchesType(value, Type)) {
    throw new TypeError(`Expected ${Type?.name ?? 'a type constructor'}`);
  }
};

const contract = (fn, ...types) => {
  const resultType = types.pop();
  return function (...args) {
    if (args.length !== types.length) {
      throw new TypeError('Unexpected number of arguments');
    }
    args.forEach((value, index) => checkType(value, types[index]));
    const result = fn.apply(this, args);
    checkType(result, resultType);
    return result;
  };
};

module.exports = { contract };
