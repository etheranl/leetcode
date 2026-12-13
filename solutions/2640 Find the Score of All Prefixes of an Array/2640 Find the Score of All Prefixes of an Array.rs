// @desc see:https://leetcode.com/problems/find-the-score-of-all-prefixes-of-an-array/description/

impl Solution {
    pub fn find_prefix_score(nums: Vec<i32>) -> Vec<i64> {
        let mut max = 0;
        let mut score = 0;

        nums.into_iter()
            .map(|num| {
                let num = num.cast_unsigned();

                max = max.max(num);
                score += u64::from(num + max);

                score as _
            })
            .collect()
    }
}
