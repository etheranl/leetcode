/**
 * @desc see:https://leetcode.com/problems/minimum-suffix-flips/description/
 */

/**
 * @param {string} target
 * @return {number}
 */
function minFlips(target) {
    let ans = 0;
    for (const c of target){
        if (ans % 2 !== +c) {
            ++ans;
        }
    }
    return ans;
}
