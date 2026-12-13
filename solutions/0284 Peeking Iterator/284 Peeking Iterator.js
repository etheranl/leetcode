/**
 * @desc see:https://leetcode.com/problems/peeking-iterator/description/
 */

/**
 * // This is the Iterator's API interface.
 * // You should not implement it, or speculate about its implementation.
 * function Iterator() {
 *    @ return {number}
 *    this.next = function() { // return the next number of the iterator
 *       ...
 *    }; 
 *
 *    @return {boolean}
 *    this.hasNext = function() { // return true if it still has numbers
 *       ...
 *    };
 * };
 */
var PeekingIterator = function (iterator) {
  this.iterator = iterator;
  this.hasPeeked = iterator.hasNext();
  this.peeked = this.hasPeeked ? iterator.next() : null;
};

/**
 * @return {number}
 */
PeekingIterator.prototype.peek = function () {
  return this.peeked;
};

/**
 * @return {number}
 */
PeekingIterator.prototype.next = function () {
  const value = this.peeked;
  this.hasPeeked = this.iterator.hasNext();
  this.peeked = this.hasPeeked ? this.iterator.next() : null;
  return value;
};

/**
 * @return {boolean}
 */
PeekingIterator.prototype.hasNext = function () {
  return this.hasPeeked;
};
