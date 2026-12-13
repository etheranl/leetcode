// @desc see:https://leetcode.com/problems/maximum-alternating-subarray-sum-with-one-deletion/description/

impl Solution {
    pub fn max_alternating_sum(nums: Vec<i32>) -> i64 {
        const NEG_INF: i64 = i64::MIN / 4;
        let mut result = NEG_INF;
        let (mut dp00, mut dp01) = (NEG_INF, NEG_INF);
        let (mut dp10, mut dp11) = (NEG_INF, NEG_INF);

        for v in nums {
            let x = v as i64;
            let ndp10 = (dp11 + x).max(dp00);
            let ndp11 = (dp10 - x).max(dp01);
            let ndp00 = dp01.max(0) + x;
            let ndp01 = dp00 - x;
            dp10 = ndp10;
            dp11 = ndp11;
            dp00 = ndp00;
            dp01 = ndp01;
            result = result.max(dp00).max(dp01).max(dp10).max(dp11);
        }

        result
    }
}
