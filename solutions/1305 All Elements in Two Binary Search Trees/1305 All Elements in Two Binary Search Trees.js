/**
 * @desc see:https://leetcode.com/problems/all-elements-in-two-binary-search-trees/description/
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
 * @param {TreeNode} root1
 * @param {TreeNode} root2
 * @return {number[]}
 */
function getAllElements(root1, root2) {
    const dfs = (root, nums)=>{
        if (!root) {
            return;
        }
        dfs(root.left, nums);
        nums.push(root.val);
        dfs(root.right, nums);
    };
    const a = [];
    const b = [];
    dfs(root1, a);
    dfs(root2, b);
    const [m, n] = [
        a.length,
        b.length
    ];
    const ans = [];
    let [i, j] = [
        0,
        0
    ];
    while(i < m && j < n){
        if (a[i] < b[j]) {
            ans.push(a[i++]);
        } else {
            ans.push(b[j++]);
        }
    }
    while(i < m){
        ans.push(a[i++]);
    }
    while(j < n){
        ans.push(b[j++]);
    }
    return ans;
}
