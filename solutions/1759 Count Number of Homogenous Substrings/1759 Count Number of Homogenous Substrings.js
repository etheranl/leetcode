/**
 * @desc see:https://leetcode.com/problems/count-number-of-homogenous-substrings/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function countHomogenous(s) {
    const mod = 1e9 + 7;
    const n = s.length;
    let ans = 0;
    for(let i = 0, j = 0; j < n; j++){
        if (s[i] !== s[j]) {
            i = j;
        }
        ans = (ans + j - i + 1) % mod;
    }
    return ans;
}
