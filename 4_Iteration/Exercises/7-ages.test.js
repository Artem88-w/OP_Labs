'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { ages } = require('./7-ages.js');

test('ages: calculates lifespans from birth and death years', () => {
  const persons = {
    lenin: { born: 1870, died: 1924 },
    mao: { born: 1893, died: 1976 },
    gandhi: { born: 1869, died: 1948 },
    hirohito: { born: 1901, died: 1989 },
  };

  assert.deepEqual(ages(persons), {
    lenin: 54, mao: 83, gandhi: 79, hirohito: 88,
  });
});

test('ages: handles an empty directory', () => {
  assert.deepEqual(ages({}), {});
});

test('ages: ignores inherited entries', () => {
  const persons = Object.create({ inherited: { born: 1900, died: 1960 } });
  persons.own = { born: 1920, died: 1980 };
  assert.deepEqual(ages(persons), { own: 60 });
});

test('ages: handles __proto__ as a name', () => {
  const persons = { ['__proto__']: { born: 1900, died: 1950 } };
  assert.deepEqual(ages(persons), { ['__proto__']: 50 });
});
