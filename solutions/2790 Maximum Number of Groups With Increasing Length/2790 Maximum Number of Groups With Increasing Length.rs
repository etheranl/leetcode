// @desc see:https://leetcode.com/problems/maximum-number-of-groups-with-increasing-length/description/

impl Solution {
    pub fn max_increasing_groups(mut usage_limits: Vec<i32>) -> i32 {
        usage_limits.sort_unstable();
        let mut s = 0i64;
        let mut k = 0i64;
        for x in usage_limits {
            s += x as i64;
            if s > k {
                k += 1;
                s -= k;
            }
        }
        k as i32
    }
}
