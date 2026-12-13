/**
 * @desc see:https://leetcode.com/problems/min-stack/description/
 */

var MinStack = function () {
  this.values = [];
  this.mins = [];
};

/** 
 * @param {number} value
 * @return {void}
 */
MinStack.prototype.push = function (val) {
  this.values.push(val);
  this.mins.push(this.mins.length ? Math.min(val, this.mins[this.mins.length - 1]) : val);
};

/**
 * @return {void}
 */
MinStack.prototype.pop = function () {
  this.values.pop();
  this.mins.pop();
};

/**
 * @return {number}
 */
MinStack.prototype.top = function () {
  return this.values[this.values.length - 1];
};

/**
 * @return {number}
 */
MinStack.prototype.getMin = function () {
  return this.mins[this.mins.length - 1];
};
