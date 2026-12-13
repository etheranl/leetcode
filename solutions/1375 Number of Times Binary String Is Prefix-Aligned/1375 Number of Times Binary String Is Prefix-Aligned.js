/**
 * @desc see:https://leetcode.com/problems/number-of-times-binary-string-is-prefix-aligned/description/
 */

/**
 * @param {number[]} flips
 * @return {number}
 */
function numTimesAllBlue(flips) {
    let ans = 0;
    let mx = 0;
    for(let i = 1; i <= flips.length; ++i){
        mx = Math.max(mx, flips[i - 1]);
        if (mx === i) {
            ++ans;
        }
    }
    return ans;
}
