// @desc see:https://leetcode.com/problems/maximum-pulse-value-after-one-subarray-rotation/description/

impl Solution {
    pub fn max_value(nums: Vec<i32>) -> i64 {
        let mut prefix = 0_i64;
        let mut mn = 0_i64;
        let mut max_even: Option<i64> = None;
        let mut max_odd = 0_i64;

        for (i, &x) in nums.iter().enumerate() {
            if i & 1 == 0 {
                prefix += x as i64;
                if let Some(me) = max_even {
                    mn = mn.min(prefix - me);
                }
                max_even = Some(max_even.map_or(prefix, |me| me.max(prefix)));
            } else {
                prefix -= x as i64;
                mn = mn.min(prefix - max_odd);
                max_odd = max_odd.max(prefix);
            }
        }

        prefix - 2 * mn
    }
}
