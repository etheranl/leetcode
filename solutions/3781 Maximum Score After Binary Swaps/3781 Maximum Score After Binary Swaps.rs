// @desc see:https://leetcode.com/problems/maximum-score-after-binary-swaps/description/

use std::collections::BinaryHeap;

impl Solution {
    pub fn maximum_score(nums: Vec<i32>, s: String) -> i64 {
        let mut pq = BinaryHeap::new();
        let mut ans = 0i64;
        for (x, b) in nums.into_iter().zip(s.bytes()) {
            pq.push(x);
            if b == b'1' {
                ans += pq.pop().unwrap() as i64;
            }
        }
        ans
    }
}
