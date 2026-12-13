/**
 * @desc see:https://leetcode.com/problems/permutation-difference-between-two-strings/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
function findPermutationDifference(s, t) {
    const d = Array(26).fill(0);
    const n = s.length;
    for(let i = 0; i < n; ++i){
        d[s.charCodeAt(i) - 97] = i;
    }
    let ans = 0;
    for(let i = 0; i < n; ++i){
        ans += Math.abs(d[t.charCodeAt(i) - 97] - i);
    }
    return ans;
}
