/**
 * @desc see:https://leetcode.com/problems/minimum-rotations-to-dial-a-number-i/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minRotations(s) {
    let ans = 0;
    let pre = 0;
    for(let i = 0; i < s.length; ++i){
        const cur = s.charCodeAt(i) - 48;
        const diff = Math.abs(cur - pre);
        ans += Math.min(diff, 10 - diff);
        pre = cur;
    }
    return ans;
}
