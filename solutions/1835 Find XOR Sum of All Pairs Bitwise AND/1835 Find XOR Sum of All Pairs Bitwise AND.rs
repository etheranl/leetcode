// @desc see:https://leetcode.com/problems/find-xor-sum-of-all-pairs-bitwise-and/description/

impl Solution {
    fn fold_xor(arr: &[i32]) -> i32 {
        arr.iter().fold(0, |result, x| result ^ x)
    }

    pub fn get_xor_sum(arr1: Vec<i32>, arr2: Vec<i32>) -> i32 {
        Self::fold_xor(&arr1) & Self::fold_xor(&arr2)
    }
}
