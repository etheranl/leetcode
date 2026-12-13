/**
 * @desc see:https://leetcode.com/problems/linked-list-random-node/description/
 */

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 */
var Solution = function (head) {
  this.values = [];
  for (let node = head; node; node = node.next) this.values.push(node.val);
};

/**
 * @return {number}
 */
Solution.prototype.getRandom = function () {
  return this.values[Math.floor(Math.random() * this.values.length)];
};
