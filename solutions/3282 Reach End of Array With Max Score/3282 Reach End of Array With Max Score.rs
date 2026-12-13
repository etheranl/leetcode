// @desc see:https://leetcode.com/problems/reach-end-of-array-with-max-score/description/

impl Solution {
    pub fn find_maximum_score(nums: Vec<i32>) -> i64 {
        let mut nums = nums;
        let mut prev = 0;

        nums.pop();

        nums.into_iter()
            .map(|num| {
                prev = prev.max(u64::from(num.cast_unsigned()));

                prev
            })
            .sum::<u64>()
            .cast_signed()
    }
}
