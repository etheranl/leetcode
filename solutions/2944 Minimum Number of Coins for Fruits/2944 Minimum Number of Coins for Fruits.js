/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-coins-for-fruits/description/
 */

/**
 * @param {number[]} prices
 * @return {number}
 */
function minimumCoins(prices) {
    const n = prices.length;
    const f = Array(n + 1).fill(0);
    const dfs = (i)=>{
        if (i * 2 >= n) {
            return prices[i - 1];
        }
        if (f[i] === 0) {
            f[i] = 1 << 30;
            for(let j = i + 1; j <= i * 2 + 1; ++j){
                f[i] = Math.min(f[i], prices[i - 1] + dfs(j));
            }
        }
        return f[i];
    };
    return dfs(1);
}
