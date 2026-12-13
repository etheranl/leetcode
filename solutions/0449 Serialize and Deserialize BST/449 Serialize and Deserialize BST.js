/**
 * @desc see:https://leetcode.com/problems/serialize-and-deserialize-bst/description/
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
  const vals = [], stack = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop();
    vals.push(node.val);
    if (node.right) stack.push(node.right);
    if (node.left) stack.push(node.left);
  }
  return vals.join(',');
};

/**
 * Decodes your encoded data to tree.
 *
 * @param {string} data
 * @return {TreeNode}
 */
var deserialize = function (data) {
  if (!data) return null;
  const vals = data.split(',').map(Number);
  const root = new TreeNode(vals[0]), stack = [root];
  for (let i = 1; i < vals.length; i++) {
    const node = new TreeNode(vals[i]);
    if (vals[i] < stack[stack.length - 1].val) stack[stack.length - 1].left = node;
    else {
      let parent = null;
      while (stack.length && stack[stack.length - 1].val < vals[i]) parent = stack.pop();
      parent.right = node;
    }
    stack.push(node);
  }
  return root;
};
