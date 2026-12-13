// @desc see:https://leetcode.com/problems/n-repeated-element-in-size-2n-array/description/

impl Solution {
    pub fn repeated_n_times(nums: Vec<i32>) -> i32 {
        let mut iter = nums.iter().copied().enumerate();

        loop {
            let (i, num) = iter.next().unwrap();

            for &prev in &nums[i.saturating_sub(3)..i] {
                if num == prev {
                    return num;
                }
            }
        }
    }
}
