// @desc see:https://leetcode.com/problems/compute-alternating-sum/description/

impl Solution {
    pub fn alternating_sum(nums: Vec<i32>) -> i32 {
        let mut result = 0;
        let (chunks, rest) = nums.as_chunks::<2>();

        for &[add, minus] in chunks {
            result += add;
            result -= minus;
        }

        if let &[last] = rest {
            result += last;
        }

        result
    }
}
