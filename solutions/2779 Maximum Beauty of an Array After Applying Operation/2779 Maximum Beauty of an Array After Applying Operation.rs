// @desc see:https://leetcode.com/problems/maximum-beauty-of-an-array-after-applying-operation/description/

impl Solution {
    pub fn maximum_beauty(nums: Vec<i32>, k: i32) -> i32 {
        let mut nums = nums;
        let diff = k * 2;

        nums.sort_unstable();

        let mut start = 0;

        for num in &nums {
            start += usize::from(num - nums[start] > diff);
        }

        (nums.len() - start) as _
    }
}
