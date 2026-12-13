// @desc see:https://leetcode.com/problems/count-prime-gap-balanced-subarrays/description/

use std::collections::VecDeque;

impl Solution {
    pub fn prime_subarray(nums: Vec<i32>, k: i32) -> i32 {
        let max_val = nums.iter().copied().max().unwrap_or(2).max(2) as usize;
        let mut is_prime = vec![true; max_val + 1];
        is_prime[0] = false;
        is_prime[1] = false;
        let mut p = 2usize;
        while p * p <= max_val {
            if is_prime[p] {
                let mut j = p * p;
                while j <= max_val {
                    is_prime[j] = false;
                    j += p;
                }
            }
            p += 1;
        }

        let mut min_q: VecDeque<usize> = VecDeque::new();
        let mut max_q: VecDeque<usize> = VecDeque::new();
        let mut last: isize = -1;
        let mut last2: isize = -1;
        let mut left = 0usize;
        let mut ans = 0i64;

        for (i, &x) in nums.iter().enumerate() {
            if is_prime[x as usize] {
                last2 = last;
                last = i as isize;

                while let Some(&back) = min_q.back() {
                    if x <= nums[back] {
                        min_q.pop_back();
                    } else {
                        break;
                    }
                }
                min_q.push_back(i);

                while let Some(&back) = max_q.back() {
                    if x >= nums[back] {
                        max_q.pop_back();
                    } else {
                        break;
                    }
                }
                max_q.push_back(i);

                while nums[*max_q.front().unwrap()] - nums[*min_q.front().unwrap()] > k {
                    left += 1;
                    if *min_q.front().unwrap() < left {
                        min_q.pop_front();
                    }
                    if *max_q.front().unwrap() < left {
                        max_q.pop_front();
                    }
                }
            }

            ans += (last2 - left as isize + 1) as i64;
        }

        ans as i32
    }
}
