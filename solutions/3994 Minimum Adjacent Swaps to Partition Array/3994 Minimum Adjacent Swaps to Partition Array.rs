// @desc see:https://leetcode.com/problems/minimum-adjacent-swaps-to-partition-array/description/

impl Solution {
    pub fn min_adjacent_swaps(nums: Vec<i32>, a: i32, b: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut result = 0i64;
        let mut cnt1 = 0i64;
        let mut cnt2 = 0i64;
        for &x in &nums {
            if x < a {
                result = (result + cnt1 + cnt2) % MOD;
            } else if x <= b {
                cnt1 += 1;
                result = (result + cnt2) % MOD;
            } else {
                cnt2 += 1;
            }
        }
        result as i32
    }
}
