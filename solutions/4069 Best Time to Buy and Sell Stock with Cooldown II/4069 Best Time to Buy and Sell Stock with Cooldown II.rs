// @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown-ii/description/

impl Solution {
    pub fn max_profit(prices: Vec<i32>, cooldown: i32, costs: Vec<i32>) -> i32 {
        let n = prices.len();
        let cd = cooldown as usize;
        let mut dp = vec![0i32; n + 1];
        for j in 0..n {
            let mut mx = dp[j];
            let pj = prices[j];
            for i in 0..j {
                let prev_idx = i.saturating_sub(cd);
                let cand = dp[prev_idx] + pj - prices[i] - costs[j - i];
                if cand > mx {
                    mx = cand;
                }
            }
            dp[j + 1] = mx;
        }
        dp[n]
    }
}
