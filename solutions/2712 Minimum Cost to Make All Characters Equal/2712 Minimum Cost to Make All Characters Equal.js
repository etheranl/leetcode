/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-make-all-characters-equal/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minimumCost(s) {
    let ans = 0;
    const n = s.length;
    for(let i = 1; i < n; ++i){
        if (s[i] !== s[i - 1]) {
            ans += Math.min(i, n - i);
        }
    }
    return ans;
}
