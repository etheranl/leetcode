/**
 * @desc see:https://leetcode.com/problems/alternating-digit-sum/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function alternateDigitSum(n) {
    let ans = 0;
    let sign = 1;
    while(n){
        ans += n % 10 * sign;
        sign = -sign;
        n = Math.floor(n / 10);
    }
    return ans * -sign;
}
