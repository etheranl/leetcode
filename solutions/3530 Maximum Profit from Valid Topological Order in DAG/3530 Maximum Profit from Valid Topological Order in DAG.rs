// @desc see:https://leetcode.com/problems/maximum-profit-from-valid-topological-order-in-dag/description/

impl Solution {
    pub fn max_profit(n: i32, edges: Vec<Vec<i32>>, score: Vec<i32>) -> i32 {
        let n = n as usize;
        let mut prereq = vec![0usize; n];
        for e in edges {
            prereq[e[1] as usize] |= 1usize << (e[0] as usize);
        }

        let total = 1usize << n;
        let mut dp = vec![-1i32; total];
        dp[0] = 0;

        for mask in 0..total {
            let cur = dp[mask];
            if cur == -1 {
                continue;
            }
            let pos = (mask.count_ones() + 1) as i32;
            for i in 0..n {
                let bit = 1usize << i;
                if (mask & bit) == 0 && (mask & prereq[i]) == prereq[i] {
                    let next = mask | bit;
                    dp[next] = dp[next].max(cur + pos * score[i]);
                }
            }
        }

        dp[total - 1]
    }
}
