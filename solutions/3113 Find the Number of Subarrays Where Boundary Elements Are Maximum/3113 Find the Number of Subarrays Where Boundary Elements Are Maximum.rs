// @desc see:https://leetcode.com/problems/find-the-number-of-subarrays-where-boundary-elements-are-maximum/description/

impl Solution {
    pub fn number_of_subarrays(nums: Vec<i32>) -> i64 {
        let mut stk: Vec<(i32, i64)> = Vec::new();
        let mut ans = 0i64;
        for x in nums {
            while let Some(&(top, _)) = stk.last() {
                if top < x {
                    stk.pop();
                } else {
                    break;
                }
            }
            if let Some(last) = stk.last_mut().filter(|(top, _)| *top == x) {
                last.1 += 1;
            } else {
                stk.push((x, 1));
            }
            ans += stk.last().unwrap().1;
        }
        ans
    }
}
