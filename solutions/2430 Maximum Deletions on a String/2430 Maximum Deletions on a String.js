/**
 * @desc see:https://leetcode.com/problems/maximum-deletions-on-a-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function deleteString(s) {
    const n = s.length;
    const f = new Array(n).fill(0);
    const dfs = (i)=>{
        if (i == n) {
            return 0;
        }
        if (f[i] > 0) {
            return f[i];
        }
        f[i] = 1;
        for(let j = 1; j <= n - i >> 1; ++j){
            if (s.slice(i, i + j) == s.slice(i + j, i + j + j)) {
                f[i] = Math.max(f[i], dfs(i + j) + 1);
            }
        }
        return f[i];
    };
    return dfs(0);
}
