// @desc see:https://leetcode.com/problems/number-of-subsequences-with-odd-sum/description/

impl Solution {
    pub fn subsequence_count(nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let (mut even, mut odd) = (0i64, 0i64);
        for x in nums {
            if x & 1 == 1 {
                (even, odd) = ((even + odd) % MOD, (even + odd + 1) % MOD);
            } else {
                (even, odd) = ((even + even + 1) % MOD, (odd + odd) % MOD);
            }
        }
        odd as i32
    }
}
