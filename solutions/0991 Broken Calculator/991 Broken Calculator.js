/**
 * @desc see:https://leetcode.com/problems/broken-calculator/description/
 */

/**
 * @param {number} startValue
 * @param {number} target
 * @return {number}
 */
function brokenCalc(startValue, target) {
    let ans = 0;
    for(; startValue < target; ++ans){
        if (target & 1) {
            ++target;
        } else {
            target >>= 1;
        }
    }
    ans += startValue - target;
    return ans;
}
