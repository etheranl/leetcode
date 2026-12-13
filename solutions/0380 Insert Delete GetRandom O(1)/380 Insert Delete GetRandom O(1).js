/**
 * @desc see:https://leetcode.com/problems/insert-delete-getrandom-o1/description/
 */

var RandomizedSet = function () {
  this.values = [];
  this.index = new Map();
};

/** 
 * @param {number} val
 * @return {boolean}
 */
RandomizedSet.prototype.insert = function (val) {
  if (this.index.has(val)) return false;
  this.index.set(val, this.values.length);
  this.values.push(val);
  return true;
};

/** 
 * @param {number} val
 * @return {boolean}
 */
RandomizedSet.prototype.remove = function (val) {
  if (!this.index.has(val)) return false;
  const i = this.index.get(val), last = this.values.pop();
  if (last !== val) {
    this.values[i] = last;
    this.index.set(last, i);
  }
  this.index.delete(val);
  return true;
};

/**
 * @return {number}
 */
RandomizedSet.prototype.getRandom = function () {
  return this.values[Math.floor(Math.random() * this.values.length)];
};
