/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-consecutive-values-you-can-make/description/
 */

/**
 * @param {number[]} coins
 * @return {number}
 */
function getMaximumConsecutive(coins) {
    coins.sort((a, b)=>a - b);
    let ans = 1;
    for (const v of coins){
        if (v > ans) {
            break;
        }
        ans += v;
    }
    return ans;
}
