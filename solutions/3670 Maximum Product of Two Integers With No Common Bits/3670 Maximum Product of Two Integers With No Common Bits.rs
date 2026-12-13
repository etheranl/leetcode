// @desc see:https://leetcode.com/problems/maximum-product-of-two-integers-with-no-common-bits/description/

impl Solution {
    pub fn max_product(nums: Vec<i32>) -> i64 {
        let mx = *nums.iter().max().unwrap_or(&0);
        if mx <= 0 {
            return 0;
        }
        let b = (32 - (mx as u32).leading_zeros()) as usize;
        let size = 1usize << b;
        let u = size - 1;
        let mut dp = vec![0i32; size];
        for &x in &nums {
            dp[x as usize] = x;
        }
        for bit in 0..b {
            let mut s = 1usize << bit;
            while s < size {
                dp[s] = dp[s].max(dp[s ^ (1 << bit)]);
                s = (s + 1) | (1 << bit);
            }
        }
        let mut ans = 0i64;
        for &x in &nums {
            let comp = u ^ (x as usize);
            ans = ans.max(x as i64 * dp[comp] as i64);
        }
        ans
    }
}
