/**
 * @desc see:https://leetcode.com/problems/calculate-amount-paid-in-taxes/description/
 */

/**
 * @param {number[][]} brackets
 * @param {number} income
 * @return {number}
 */
function calculateTax(brackets, income) {
    let ans = 0;
    let prev = 0;
    for (const [upper, percent] of brackets){
        ans += Math.max(0, Math.min(income, upper) - prev) * percent;
        prev = upper;
    }
    return ans / 100;
}
