// @desc see:https://leetcode.com/problems/make-a-positive-array/description/

impl Solution {
    pub fn make_array_positive(nums: Vec<i32>) -> i32 {
        let mut ans = 0i32;
        let mut l = -1isize;
        let mut pre_mx = 0i64;
        let mut s = 0i64;

        for r in 0..nums.len() {
            let x = nums[r] as i64;
            s += x;
            let len = r as isize - l;
            if len > 2 && s <= pre_mx {
                ans += 1;
                l = r as isize;
                pre_mx = 0;
                s = 0;
            } else if len >= 2 {
                pre_mx = pre_mx.max(s - x - nums[r - 1] as i64);
            }
        }

        ans
    }
}
