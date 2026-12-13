/**
 * @desc see:https://leetcode.com/problems/even-odd-tree/description/
 */

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var isEvenOddTree = function(root) {
  let queue = [root];
  let level = 0;

  while (queue.length) {
    const levelSize = queue.length;
    let prevValue = level % 2 === 0 ? -Infinity : Infinity;
    const newQueue = [];

    for (let i = 0; i < levelSize; i++) {
      const node = queue[i];
      const isEvenLevel = level % 2 === 0;
      const isOddValue = node.val % 2 === 1;

      if (isEvenLevel && (!isOddValue || node.val <= prevValue)) return false;
      if (!isEvenLevel && (isOddValue || node.val >= prevValue)) return false;

      prevValue = node.val;
      if (node.left) newQueue.push(node.left);
      if (node.right) newQueue.push(node.right);
    }

    queue = newQueue;
    level++;
  }

  return true;
};
