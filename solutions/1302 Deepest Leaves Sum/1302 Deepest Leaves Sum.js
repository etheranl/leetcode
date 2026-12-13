/**
 * @desc see:https://leetcode.com/problems/deepest-leaves-sum/description/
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
 * @return {number}
 */
function deepestLeavesSum(root) {
    let q = [
        root
    ];
    let ans = 0;
    while(q.length){
        const nq = [];
        ans = 0;
        for (const { val, left, right } of q){
            ans += val;
            left && nq.push(left);
            right && nq.push(right);
        }
        q = nq;
    }
    return ans;
}
