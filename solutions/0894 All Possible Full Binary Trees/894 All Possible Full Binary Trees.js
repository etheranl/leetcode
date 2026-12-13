/**
 * @desc see:https://leetcode.com/problems/all-possible-full-binary-trees/description/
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
 * @param {number} n
 * @return {TreeNode[]}
 */
function allPossibleFBT(n) {
    const f = new Array(n + 1).fill(0).map(()=>[]);
    const dfs = (n)=>{
        if (f[n].length) {
            return f[n];
        }
        if (n === 1) {
            f[n].push(new TreeNode(0));
            return f[n];
        }
        const ans = [];
        for(let i = 0; i < n - 1; ++i){
            const j = n - 1 - i;
            for (const left of dfs(i)){
                for (const right of dfs(j)){
                    ans.push(new TreeNode(0, left, right));
                }
            }
        }
        return f[n] = ans;
    };
    return dfs(n);
}
