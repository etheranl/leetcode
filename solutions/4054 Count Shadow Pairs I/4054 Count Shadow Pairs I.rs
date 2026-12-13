// @desc see:https://leetcode.com/problems/count-shadow-pairs-i/description/

impl Solution {
    pub fn shadow_pairs(nums: Vec<i32>) -> i64 {
        let mut result = 0_i64;
        let mut stk_val: Vec<i32> = Vec::new();
        let mut stk_cnt: Vec<i64> = Vec::new();
        let mut total = 0_i64;

        for x in nums {
            while let Some(&top) = stk_val.last() {
                if top > x {
                    stk_val.pop();
                    total -= stk_cnt.pop().unwrap();
                } else {
                    break;
                }
            }
            if stk_val.last() == Some(&x) {
                let last_cnt = *stk_cnt.last().unwrap();
                result += total - last_cnt;
                *stk_cnt.last_mut().unwrap() += 1;
            } else {
                result += total;
                stk_val.push(x);
                stk_cnt.push(1);
            }
            total += 1;
        }

        result
    }
}
