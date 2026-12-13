// @desc see:https://leetcode.com/problems/maximum-profit-from-trading-stocks/description/

impl Solution {
    pub fn maximum_profit(present: Vec<i32>, future: Vec<i32>, budget: i32) -> i32 {
        let budget = budget as usize;
        let mut f = vec![0i32; budget + 1];
        for (&p, &fut) in present.iter().zip(&future) {
            let cost = p as usize;
            let profit = fut - p;
            if profit <= 0 || cost > budget {
                continue;
            }
            for j in (cost..=budget).rev() {
                f[j] = f[j].max(f[j - cost] + profit);
            }
        }
        f[budget]
    }
}
