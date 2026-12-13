/**
 * @desc see:https://leetcode.com/problems/maximum-binary-tree/description/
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
 * @param {number[]} nums
 * @return {TreeNode}
 */
function constructMaximumBinaryTree(nums) {
    const n = nums.length;
    if (n === 0) {
        return null;
    }
    const [val, i] = nums.reduce((r, v, i)=>r[0] < v ? [
            v,
            i
        ] : r, [
        -1,
        0
    ]);
    return new TreeNode(val, constructMaximumBinaryTree(nums.slice(0, i)), constructMaximumBinaryTree(nums.slice(i + 1)));
}
