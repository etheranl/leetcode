// @desc see:https://leetcode.com/problems/find-all-duplicates-in-an-array/description/

impl Solution {
    pub fn find_duplicates(nums: Vec<i32>) -> Vec<i32> {
        const MARKER: i32 = 1 << 31;

        let mut result = Vec::new();
        let mut nums = nums;

        for i in 0..nums.len() {
            let num = nums[i] & !MARKER;
            let target = &mut nums[(num - 1) as usize];

            if *target & MARKER == 0 {
                *target |= MARKER;
            } else {
                result.push(num);
            }
        }

        result
    }
}
