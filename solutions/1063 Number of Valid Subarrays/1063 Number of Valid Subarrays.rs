// @desc see:https://leetcode.com/problems/number-of-valid-subarrays/description/

impl Solution {
    pub fn valid_subarrays(nums: Vec<i32>) -> i32 {
        let mut stack = vec![];
        let mut res = 0;
        for x in nums {
            while let Some(&top) = stack.last() {
                if top > x {
                    stack.pop();
                } else {
                    break;
                }
            }
            stack.push(x);
            res += stack.len();
        }
        res as i32
    }
}
