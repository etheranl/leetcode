// @desc see:https://leetcode.com/problems/maximum-valid-pair-sum/description/

impl Solution {
    pub fn max_valid_pair_sum(nums: Vec<i32>, k: i32) -> i32 {
        let k = k as usize;
        let mut ans = 0;
        let mut x = 0;
        for j in k..nums.len() {
            let y = nums[j];
            x = x.max(nums[j - k]);
            ans = ans.max(x + y);
        }
        ans
    }
}
