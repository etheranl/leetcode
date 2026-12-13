/**
 * @desc see:https://leetcode.com/problems/insert-delete-getrandom-o1-duplicates-allowed/description/
 */

var RandomizedCollection = function () {
  this.values = [];
  this.positions = new Map();
};

/** 
 * @param {number} val
 * @return {boolean}
 */
RandomizedCollection.prototype.insert = function (val) {
  if (!this.positions.has(val)) this.positions.set(val, new Set());
  const set = this.positions.get(val), absent = set.size === 0;
  set.add(this.values.length);
  this.values.push(val);
  return absent;
};

/** 
 * @param {number} val
 * @return {boolean}
 */
RandomizedCollection.prototype.remove = function (val) {
  const set = this.positions.get(val);
  if (!set || set.size === 0) return false;
  const i = set.values().next().value;
  set.delete(i);
  const lastIndex = this.values.length - 1, last = this.values[lastIndex];
  if (i !== lastIndex) {
    this.values[i] = last;
    const lastSet = this.positions.get(last);
    lastSet.delete(lastIndex);
    lastSet.add(i);
  }
  this.values.pop();
  return true;
};

/**
 * @return {number}
 */
RandomizedCollection.prototype.getRandom = function () {
  return this.values[Math.floor(Math.random() * this.values.length)];
};
