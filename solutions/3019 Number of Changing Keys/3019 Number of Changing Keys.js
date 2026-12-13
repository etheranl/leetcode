/**
 * @desc see:https://leetcode.com/problems/number-of-changing-keys/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function countKeyChanges(s) {
    s = s.toLowerCase();
    let ans = 0;
    for(let i = 1; i < s.length; ++i){
        if (s[i] !== s[i - 1]) {
            ++ans;
        }
    }
    return ans;
}
