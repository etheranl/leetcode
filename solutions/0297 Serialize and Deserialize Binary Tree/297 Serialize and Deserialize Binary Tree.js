/**
 * @desc see:https://leetcode.com/problems/serialize-and-deserialize-binary-tree/description/
 */

/**
 * Definition for a binary tree node.
 * function TreeNode(val) {
 *     this.val = val;
 *     this.left = this.right = null;
 * }
 */
/**
 * Encodes a tree to a single string.
 *
 * @param {TreeNode} root
 * @return {string}
 */
var serialize = function (root) {
  const parts = [], queue = [root];
  for (let i = 0; i < queue.length; i++) {
    const node = queue[i];
    if (!node) {
      parts.push('#');
      continue;
    }
    parts.push(node.val);
    queue.push(node.left, node.right);
  }
  return parts.join(',');
};

/**
 * Decodes your encoded data to tree.
 *
 * @param {string} data
 * @return {TreeNode}
 */
var deserialize = function (data) {
  const parts = data.split(',');
  if (parts[0] === '#') return null;
  const root = new TreeNode(Number(parts[0])), queue = [root];
  for (let i = 0, k = 1; i < queue.length; i++) {
    const node = queue[i];
    if (parts[k] !== '#') {
      node.left = new TreeNode(Number(parts[k]));
      queue.push(node.left);
    }
    k++;
    if (parts[k] !== '#') {
      node.right = new TreeNode(Number(parts[k]));
      queue.push(node.right);
    }
    k++;
  }
  return root;
};
