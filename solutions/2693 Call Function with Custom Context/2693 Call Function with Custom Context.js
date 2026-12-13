/**
 * @desc see:https://leetcode.com/problems/call-function-with-custom-context/description/
 */

/**
 * @param {Object} context
 * @param {Array} args
 * @return {null|boolean|number|string|Array|Object}
 */
Function.prototype.callPolyfill = function(context, ...args) {
    const fn = this.bind(context);
    return fn(...args);
};
