// @desc see:https://leetcode.com/problems/check-if-a-number-is-majority-element-in-a-sorted-array/description/

impl Solution {
    pub fn is_majority_element(nums: Vec<i32>, target: i32) -> bool {
        let mut first: Option<usize> = None;
        let mut last: Option<usize> = None;
        let n = nums.len();
        for i in 0..n {
            if nums[i] == target {
                if first.is_none() {
                    first = Some(i);
                }
                last = Some(i);
            }
        }
        if let Some(first) = first {
            last.unwrap() - first + 1 > n / 2
        } else {
            false
        }
    }
}
