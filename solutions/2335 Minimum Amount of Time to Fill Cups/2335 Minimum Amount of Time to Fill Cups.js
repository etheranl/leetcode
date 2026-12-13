/**
 * @desc see:https://leetcode.com/problems/minimum-amount-of-time-to-fill-cups/description/
 */

/**
 * @param {number[]} amount
 * @return {number}
 */
function fillCups(amount) {
    amount.sort((a, b)=>a - b);
    let [a, b, c] = amount;
    let diff = a + b - c;
    if (diff <= 0) return c;
    else return Math.floor((diff + 1) / 2) + c;
}
