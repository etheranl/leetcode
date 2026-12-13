// @desc see:https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/description/

impl Solution {
    pub fn find_disappeared_numbers(nums: Vec<i32>) -> Vec<i32> {
        const MARKER: i32 = 1 << 31;

        let mut nums = nums;

        for i in 0..nums.len() {
            let index = ((nums[i] & !MARKER) - 1) as usize;

            nums[index] |= MARKER;
        }

        (1..=nums.len() as _)
            .filter(|i| nums[(i - 1) as usize] & MARKER == 0)
            .collect()
    }
}
