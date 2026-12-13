// @desc see:https://leetcode.com/problems/merge-operations-to-turn-array-into-a-palindrome/description/

impl Solution {
    pub fn minimum_operations(nums: Vec<i32>) -> i32 {
        let mut i = 0usize;
        let mut j = nums.len() - 1;
        let mut a = nums[i] as i64;
        let mut b = nums[j] as i64;
        let mut ans = 0;
        while i < j {
            if a < b {
                i += 1;
                a += nums[i] as i64;
                ans += 1;
            } else if b < a {
                j -= 1;
                b += nums[j] as i64;
                ans += 1;
            } else {
                i += 1;
                j -= 1;
                a = nums[i] as i64;
                b = nums[j] as i64;
            }
        }
        ans
    }
}
