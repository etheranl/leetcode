/**
 * @desc see:https://leetcode.com/problems/most-frequent-subtree-sum/description/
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
 * @return {number[]}
 */
var findFrequentTreeSum = function (root) {
  const count = new Map();
  let best = 0;
  const sum = (node) => {
    if (!node) return 0;
    const total = node.val + sum(node.left) + sum(node.right), freq = (count.get(total) || 0) + 1;
    count.set(total, freq);
    best = Math.max(best, freq);
    return total;
  };
  sum(root);
  return [...count].filter(([, freq]) => freq === best).map(([total]) => total);
};
