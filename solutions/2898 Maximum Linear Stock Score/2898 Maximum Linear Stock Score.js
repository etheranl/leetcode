/**
 * @desc see:https://leetcode.com/problems/maximum-linear-stock-score/description/
 */

function maxScore(prices) {
    const cnt = new Map();
    for(let i = 0; i < prices.length; ++i){
        const j = prices[i] - i;
        cnt.set(j, (cnt.get(j) || 0) + prices[i]);
    }
    return Math.max(...cnt.values());
}
