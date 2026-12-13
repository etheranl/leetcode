// @desc see:https://leetcode.com/problems/longest-strictly-increasing-subsequence-with-non-zero-bitwise-and/description/

impl Solution {
    pub fn longest_subsequence(nums: Vec<i32>) -> i32 {
        let max_val = *nums.iter().max().unwrap_or(&0);
        let m = 32 - (max_val as u32).leading_zeros();
        let mut ans = 0usize;
        for i in 0..m {
            let mut g = Vec::new();
            for &x in &nums {
                if ((x >> i) & 1) == 1 {
                    let j = g.partition_point(|&v| v < x);
                    if j == g.len() {
                        g.push(x);
                    } else {
                        g[j] = x;
                    }
                }
            }
            ans = ans.max(g.len());
        }
        ans as i32
    }
}
