// @desc see:https://leetcode.com/problems/maximum-subarray-sum-of-fixed-length-after-at-most-k-swaps/description/

impl Solution {
    pub fn max_sum(nums: Vec<i32>, length: i32, k: i32) -> i64 {
        let n = nums.len();
        let length = length as usize;
        let max_swaps = (k as usize).min(length).min(n - length);
        let mut ans = i64::MIN;

        for i in 0..=n - length {
            let mut internal = nums[i..i + length].to_vec();
            let mut external = Vec::with_capacity(n - length);
            external.extend_from_slice(&nums[..i]);
            external.extend_from_slice(&nums[i + length..]);

            internal.sort_unstable();
            external.sort_unstable_by(|a, b| b.cmp(a));

            let mut total: i64 = internal.iter().map(|&v| v as i64).sum();
            for j in 0..max_swaps {
                let gain = external[j] as i64 - internal[j] as i64;
                if gain <= 0 {
                    break;
                }
                total += gain;
            }
            ans = ans.max(total);
        }

        ans
    }
}
