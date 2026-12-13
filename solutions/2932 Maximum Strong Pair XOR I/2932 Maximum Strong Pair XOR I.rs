// @desc see:https://leetcode.com/problems/maximum-strong-pair-xor-i/description/

impl Solution {
    pub fn maximum_strong_pair_xor(nums: Vec<i32>) -> i32 {
        let mut ans = 0;
        for &x in &nums {
            for &y in &nums {
                if (x - y).abs() <= x.min(y) {
                    ans = ans.max(x ^ y);
                }
            }
        }
        ans
    }
}
