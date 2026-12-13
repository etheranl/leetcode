// @desc see:https://leetcode.com/problems/minimum-number-of-coins-for-fruits-ii/description/

use std::collections::VecDeque;

impl Solution {
    pub fn minimum_coins(prices: Vec<i32>) -> i32 {
        let n = prices.len();
        let mut dp: Vec<i64> = prices.into_iter().map(|x| x as i64).collect();
        let mut q: VecDeque<usize> = VecDeque::new();
        for i in (1..=n).rev() {
            while let Some(&front) = q.front() {
                if front > i * 2 + 1 {
                    q.pop_front();
                } else {
                    break;
                }
            }
            if i <= (n - 1) / 2 {
                if let Some(&front) = q.front() {
                    dp[i - 1] += dp[front - 1];
                }
            }
            while let Some(&back) = q.back() {
                if dp[back - 1] >= dp[i - 1] {
                    q.pop_back();
                } else {
                    break;
                }
            }
            q.push_back(i);
        }
        dp[0] as i32
    }
}
