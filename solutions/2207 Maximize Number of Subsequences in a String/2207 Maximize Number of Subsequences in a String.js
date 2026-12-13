/**
 * @desc see:https://leetcode.com/problems/maximize-number-of-subsequences-in-a-string/description/
 */

/**
 * @param {string} text
 * @param {string} pattern
 * @return {number}
 */
function maximumSubsequenceCount(text, pattern) {
    let ans = 0;
    let [x, y] = [
        0,
        0
    ];
    for (const c of text){
        if (c === pattern[1]) {
            ++y;
            ans += x;
        }
        if (c === pattern[0]) {
            ++x;
        }
    }
    ans += Math.max(x, y);
    return ans;
}
