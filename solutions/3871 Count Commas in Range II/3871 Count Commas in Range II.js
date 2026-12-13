/**
 * @desc see:https://leetcode.com/problems/count-commas-in-range-ii/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function countCommas(n) {
    let ans = 0;
    for(let x = 1000; x <= n; x *= 1000){
        ans += n - x + 1;
    }
    return ans;
}
