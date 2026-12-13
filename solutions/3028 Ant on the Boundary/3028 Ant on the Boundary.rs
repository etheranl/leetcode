// @desc see:https://leetcode.com/problems/ant-on-the-boundary/description/

impl Solution {
    pub fn return_to_boundary_count(nums: Vec<i32>) -> i32 {
        let mut position = 0;
        let mut result = 0;

        for num in nums {
            position += num;
            result += i32::from(position == 0);
        }

        result
    }
}
