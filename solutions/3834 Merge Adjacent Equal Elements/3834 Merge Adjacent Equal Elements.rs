// @desc see:https://leetcode.com/problems/merge-adjacent-equal-elements/description/

impl Solution {
    pub fn merge_adjacent(nums: Vec<i32>) -> Vec<i64> {
        let mut result = Vec::new();

        for num in nums {
            let mut num = i64::from(num);

            while result.pop_if(|last| *last == num).is_some() {
                num *= 2;
            }

            result.push(num);
        }

        result
    }
}
