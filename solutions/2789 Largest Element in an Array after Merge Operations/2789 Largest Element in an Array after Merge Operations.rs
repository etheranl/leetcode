// @desc see:https://leetcode.com/problems/largest-element-in-an-array-after-merge-operations/description/

impl Solution {
    pub fn max_array_value(nums: Vec<i32>) -> i64 {
        let mut stack = Vec::<u64>::new();

        for &num in nums.iter().rev() {
            let mut num = u64::from(num.cast_unsigned());

            while let Some(&top) = stack.last() {
                if top < num {
                    break;
                }

                num += top;
                stack.pop();
            }

            stack.push(num);
        }

        stack.iter().fold(0, |max, &num| max.max(num)) as _
    }
}
