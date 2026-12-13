/**
 * @desc see:https://leetcode.com/problems/maximum-69-number/description/
 */

/**
 * @param {number} num
 * @return {number}
 */
function maximum69Number(num) {
    return Number((num + '').replace('6', '9'));
}
