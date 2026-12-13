// @desc see:https://leetcode.com/problems/bitwise-or-of-all-subsequence-sums/description/

impl Solution {
    pub fn subsequence_sum_or(nums: Vec<i32>) -> i64 {
        let mut cnt = [0i64; 64];
        let mut ans = 0i64;
        for v in nums {
            for i in 0..31 {
                if (v >> i) & 1 == 1 {
                    cnt[i] += 1;
                }
            }
        }
        for i in 0..63 {
            if cnt[i] > 0 {
                ans |= 1i64 << i;
            }
            cnt[i + 1] += cnt[i] / 2;
        }
        ans
    }
}
