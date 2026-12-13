/**
 * @desc see:https://leetcode.com/problems/letter-case-permutation/description/
 */

/**
 * @param {string} s
 * @return {string[]}
 */
function letterCasePermutation(s) {
    const t = s.split('');
    const ans = [];
    const dfs = (i)=>{
        if (i >= t.length) {
            ans.push(t.join(''));
            return;
        }
        dfs(i + 1);
        if (t[i].charCodeAt(0) >= 65) {
            t[i] = String.fromCharCode(t[i].charCodeAt(0) ^ 32);
            dfs(i + 1);
        }
    };
    dfs(0);
    return ans;
}
