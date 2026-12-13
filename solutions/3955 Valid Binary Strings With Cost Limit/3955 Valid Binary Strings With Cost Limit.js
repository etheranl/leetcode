/**
 * @desc see:https://leetcode.com/problems/valid-binary-strings-with-cost-limit/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {string[]}
 */
function generateValidStrings(n, k) {
    const ans = [];
    const path = [];
    const dfs = (i, tot)=>{
        if (i >= n) {
            ans.push(path.join(''));
            return;
        }
        path.push('0');
        dfs(i + 1, tot);
        path.pop();
        if ((path.length === 0 || path[path.length - 1] === '0') && tot + i <= k) {
            path.push('1');
            dfs(i + 1, tot + i);
            path.pop();
        }
    };
    dfs(0, 0);
    return ans;
}
