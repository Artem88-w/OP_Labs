'use strict';

const iterate = (object, callback) => {
  for (const key in object) {
    if (Object.hasOwn(object, key)) {
      callback(key, object[key], object);
    }
  }
};

module.exports = { iterate };
