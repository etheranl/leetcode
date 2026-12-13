/**
 * @desc see:https://leetcode.com/problems/implement-stack-using-queues/description/
 */

var MyStack = function () {
  this.queue = [];
};

/** 
 * @param {number} x
 * @return {void}
 */
MyStack.prototype.push = function (x) {
  this.queue.push(x);
  for (let i = 1; i < this.queue.length; i++) this.queue.push(this.queue.shift());
};

/**
 * @return {number}
 */
MyStack.prototype.pop = function () {
  return this.queue.shift();
};

/**
 * @return {number}
 */
MyStack.prototype.top = function () {
  return this.queue[0];
};

/**
 * @return {boolean}
 */
MyStack.prototype.empty = function () {
  return this.queue.length === 0;
};
