'use strict';

const array = () => {
  const items = [];
  const at = (index) => items[index];
  at.push = (value) => items.push(value);
  at.pop = () => items.pop();
  return at;
};

module.exports = { array };
