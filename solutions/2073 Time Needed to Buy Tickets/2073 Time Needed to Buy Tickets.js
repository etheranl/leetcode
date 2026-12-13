/**
 * @desc see:https://leetcode.com/problems/time-needed-to-buy-tickets/description/
 */

/**
 * @param {number[]} tickets
 * @param {number} k
 * @return {number}
 */
function timeRequiredToBuy(tickets, k) {
    let ans = 0;
    const n = tickets.length;
    for(let i = 0; i < n; ++i){
        ans += Math.min(tickets[i], i <= k ? tickets[k] : tickets[k] - 1);
    }
    return ans;
}
