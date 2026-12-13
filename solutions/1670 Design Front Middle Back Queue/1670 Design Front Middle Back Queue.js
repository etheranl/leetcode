/**
 * @desc see:https://leetcode.com/problems/design-front-middle-back-queue/description/
 */

var FrontMiddleBackQueue = function() {
  this.elements = [];
};

/**
 * @param {number} val
 * @return {void}
 */
FrontMiddleBackQueue.prototype.pushFront = function(val) {
  this.elements.unshift(val);
};

/**
 * @param {number} val
 * @return {void}
 */
FrontMiddleBackQueue.prototype.pushMiddle = function(val) {
  const mid = Math.floor(this.elements.length / 2);
  this.elements.splice(mid, 0, val);
};

/**
 * @param {number} val
 * @return {void}
 */
FrontMiddleBackQueue.prototype.pushBack = function(val) {
  this.elements.push(val);
};

/**
 * @return {number}
 */
FrontMiddleBackQueue.prototype.popFront = function() {
  return this.elements.length ? this.elements.shift() : -1;
};

/**
 * @return {number}
 */
FrontMiddleBackQueue.prototype.popMiddle = function() {
  if (!this.elements.length) return -1;
  const mid = Math.floor((this.elements.length - 1) / 2);
  return this.elements.splice(mid, 1)[0];
};

/**
 * @return {number}
 */
FrontMiddleBackQueue.prototype.popBack = function() {
  return this.elements.length ? this.elements.pop() : -1;
};
