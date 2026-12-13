/**
 * @desc see:https://leetcode.com/problems/restore-finishing-order/description/
 */

/**
 * @param {number[]} order
 * @param {number[]} friends
 * @return {number[]}
 */
function recoverOrder(order, friends) {
    const n = order.length;
    const d = Array(n + 1).fill(0);
    for(let i = 0; i < n; ++i){
        d[order[i]] = i;
    }
    return friends.sort((a, b)=>d[a] - d[b]);
}
