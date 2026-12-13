// @desc see:https://leetcode.com/problems/count-strictly-increasing-subarrays/description/

impl Solution {
    pub fn count_subarrays(nums: Vec<i32>) -> i64 {
        let mut ans = 1i64;
        let mut cnt = 1i64;
        for i in 1..nums.len() {
            if nums[i - 1] < nums[i] {
                cnt += 1;
            } else {
                cnt = 1;
            }
            ans += cnt;
        }
        ans
    }
}
