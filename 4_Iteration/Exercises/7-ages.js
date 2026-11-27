'use strict';

const ages = (persons) => {
  const lifespans = [];
  for (const name in persons) {
    if (!Object.hasOwn(persons, name)) continue;

    const { born, died } = persons[name];
    lifespans.push([name, died - born]);
  }
  return Object.fromEntries(lifespans);
};

module.exports = { ages };
