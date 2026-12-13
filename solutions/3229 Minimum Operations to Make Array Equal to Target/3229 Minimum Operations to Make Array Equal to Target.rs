// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-equal-to-target/description/

impl Solution {
    pub fn minimum_operations(nums: Vec<i32>, target: Vec<i32>) -> i64 {
        let mut f = (target[0] as i64 - nums[0] as i64).abs();
        for i in 1..target.len() {
            let x = target[i] as i64 - nums[i] as i64;
            let y = target[i - 1] as i64 - nums[i - 1] as i64;
            if x * y > 0 {
                let d = x.abs() - y.abs();
                if d > 0 {
                    f += d;
                }
            } else {
                f += x.abs();
            }
        }
        f
    }
}
