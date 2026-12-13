/**
 * @desc see:https://leetcode.com/problems/immutability-helper/description/
 */

var ImmutableHelper = function(obj) {
  this.original = obj;
};

/**
 * @param {Function} mutator
 * @return {JSON} clone of obj
 */
ImmutableHelper.prototype.produce = function(mutator) {
  const mutated = { _: this.original };

  mutator(proxify(mutated, { _: this.original }, (field, value) => {
    mutated[field] = value;
    return mutated;
  })._);

  return mutated._;

  function proxify(mutableObj, originalObj, setter) {
    return new Proxy(mutableObj, {
      set(_, property, value) {
        mutableObj = setter(property, value);
      },

      get(_, property) {
        let value = mutableObj[property];

        if (!value || typeof value !== 'object') {
          return value;
        } else {
          return proxify(value, originalObj[property], (field, newValue) => {
            if (value === originalObj[property]) {
              mutableObj = setter(
                property,
                value = Array.isArray(value) ? [...value] : { ...value }
              );
            }
            value[field] = newValue;
            return value;
          });
        }
      }
    });
  }
};
