// @desc see:https://leetcode.com/problems/minimum-removals-to-achieve-target-xor/description/

impl Solution {
    pub fn min_removals(nums: Vec<i32>, target: i32) -> i32 {
        let mx = *nums.iter().max().unwrap_or(&0) as u32;
        let m = 32 - mx.leading_zeros();
        if target < 0 || (target as i64) >= (1i64 << m) {
            return -1;
        }

        let lim = 1usize << m;
        let mut dp = vec![i32::MIN / 2; lim];
        dp[0] = 0;
        for &x in &nums {
            let x = x as usize;
            let mut nxt = dp.clone();
            for j in 0..lim {
                nxt[j] = nxt[j].max(dp[j ^ x] + 1);
            }
            dp = nxt;
        }

        let keep = dp[target as usize];
        if keep < 0 {
            -1
        } else {
            nums.len() as i32 - keep
        }
    }
}
