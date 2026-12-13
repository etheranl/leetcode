// @desc see:https://leetcode.com/problems/maximal-range-that-each-element-is-maximum-in-it/description/

impl Solution {
    pub fn maximum_length_of_ranges(nums: Vec<i32>) -> Vec<i32> {
        let n = nums.len();
        let mut left = vec![-1isize; n];
        let mut right = vec![n as isize; n];
        let mut stk: Vec<usize> = Vec::new();
        for (i, &x) in nums.iter().enumerate() {
            while let Some(&top) = stk.last() {
                if nums[top] <= x {
                    stk.pop();
                } else {
                    break;
                }
            }
            if let Some(&top) = stk.last() {
                left[i] = top as isize;
            }
            stk.push(i);
        }
        stk.clear();
        for i in (0..n).rev() {
            let x = nums[i];
            while let Some(&top) = stk.last() {
                if nums[top] <= x {
                    stk.pop();
                } else {
                    break;
                }
            }
            if let Some(&top) = stk.last() {
                right[i] = top as isize;
            }
            stk.push(i);
        }
        (0..n).map(|i| (right[i] - left[i] - 1) as i32).collect()
    }
}
