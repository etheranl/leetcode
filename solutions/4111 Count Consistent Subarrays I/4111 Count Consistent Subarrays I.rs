// @desc see:https://leetcode.com/problems/count-consistent-subarrays-i/description/

impl Solution {
    pub fn count_consistent(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut ans = 0i32;
        for i in 0..n {
            let mut x = nums[i];
            let mut y = x;
            for &v in &nums[i..] {
                x &= v;
                y = y.min(v);
                if x == y {
                    ans += 1;
                }
            }
        }
        ans
    }
}
