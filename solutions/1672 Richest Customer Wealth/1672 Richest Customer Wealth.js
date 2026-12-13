/**
 * @desc see:https://leetcode.com/problems/richest-customer-wealth/description/
 */

/**
 * @param {number[][]} accounts
 * @return {number}
 */
function maximumWealth(accounts) {
    return accounts.reduce((r, v)=>Math.max(r, v.reduce((r, v)=>r + v)), 0);
}
