// @desc see:https://leetcode.com/problems/minimum-number-of-coins-for-fruits/description/

impl Solution {
    pub fn minimum_coins(prices: Vec<i32>) -> i32 {
        let n = prices.len();
        let mut f = vec![0i32; n + 1];
        for i in (1..=n).rev() {
            if i * 2 >= n {
                f[i] = prices[i - 1];
            } else {
                let mut mn = i32::MAX;
                for j in (i + 1)..=(i * 2 + 1) {
                    mn = mn.min(f[j]);
                }
                f[i] = prices[i - 1] + mn;
            }
        }
        f[1]
    }
}
