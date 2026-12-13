// @desc see:https://leetcode.com/problems/count-subarrays-with-cost-less-than-or-equal-to-k/description/

use std::collections::VecDeque;

impl Solution {
    pub fn count_subarrays(nums: Vec<i32>, k: i64) -> i64 {
        let mut ans = 0i64;
        let mut q1: VecDeque<usize> = VecDeque::new();
        let mut q2: VecDeque<usize> = VecDeque::new();
        let mut l = 0usize;

        for (r, &x) in nums.iter().enumerate() {
            while let Some(&back) = q1.back() {
                if nums[back] <= x {
                    q1.pop_back();
                } else {
                    break;
                }
            }
            while let Some(&back) = q2.back() {
                if nums[back] >= x {
                    q2.pop_back();
                } else {
                    break;
                }
            }
            q1.push_back(r);
            q2.push_back(r);

            while l < r {
                let mx = nums[*q1.front().unwrap()] as i64;
                let mn = nums[*q2.front().unwrap()] as i64;
                if (mx - mn) * (r - l + 1) as i64 <= k {
                    break;
                }
                l += 1;
                if *q1.front().unwrap() < l {
                    q1.pop_front();
                }
                if *q2.front().unwrap() < l {
                    q2.pop_front();
                }
            }
            ans += (r - l + 1) as i64;
        }
        ans
    }
}
