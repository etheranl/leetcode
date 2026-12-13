// @desc see:https://leetcode.com/problems/valid-prefix-sum-rearrangement/description/

impl Solution {
    pub fn rearrange_array(mut nums: Vec<i32>, k: i64) -> Vec<i32> {
        nums.sort_unstable();
        let n = nums.len();
        let mut s = 0i64;
        for i in 0..n {
            s += nums[i] as i64;
            if s < k {
                continue;
            }
            if s > k {
                break;
            }
            if i == n - 1 || nums[0] == nums[n - 1] {
                return Vec::new();
            }
            if nums[i] == nums[n - 1] {
                nums.swap(i, 0);
            }
            nums.swap(i, n - 1);
        }
        nums
    }
}
