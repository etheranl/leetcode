// @desc see:https://leetcode.com/problems/maximum-number-of-operations-with-the-same-score-i/description/

impl Solution {
    pub fn max_operations(nums: Vec<i32>) -> i32 {
        let mut iter = nums.as_chunks::<2>().0.iter().map(|&[x, y]| x + y);
        let first = iter.next().unwrap();

        (iter.take_while(|&sum| sum == first).count() + 1) as _
    }
}
