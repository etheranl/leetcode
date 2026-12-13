// @desc see:https://leetcode.com/problems/make-the-prefix-sum-non-negative/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn make_pref_sum_non_negative(nums: Vec<i32>) -> i32 {
        let mut pq = BinaryHeap::new();
        let mut s = 0i64;
        let mut ans = 0i32;
        for x in nums {
            s += x as i64;
            if x < 0 {
                pq.push(Reverse(x));
            }
            while s < 0 {
                if let Some(Reverse(v)) = pq.pop() {
                    s -= v as i64;
                    ans += 1;
                }
            }
        }
        ans
    }
}
