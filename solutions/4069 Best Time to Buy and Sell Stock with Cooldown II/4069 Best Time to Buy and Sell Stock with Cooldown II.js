/**
 * @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown-ii/description/
 */

var maxProfit = function(prices, cooldown, costs) {
    const n = prices.length;
    const dp = new Int32Array(n + 1);
    for (let j = 0; j < n; j++) {
        let mx = dp[j];
        const pj = prices[j];
        for (let i = 0; i < j; i++) {
            const prevIdx = i - cooldown > 0 ? i - cooldown : 0;
            const cand = dp[prevIdx] + pj - prices[i] - costs[j - i];
            if (cand > mx) mx = cand;
        }
        dp[j + 1] = mx;
    }
    return dp[n];
};
