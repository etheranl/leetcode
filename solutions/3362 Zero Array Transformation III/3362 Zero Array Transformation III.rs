// @desc see:https://leetcode.com/problems/zero-array-transformation-iii/description/

use std::collections::BinaryHeap;

impl Solution {
    pub fn max_removal(nums: Vec<i32>, mut queries: Vec<Vec<i32>>) -> i32 {
        queries.sort_unstable_by_key(|q| q[0]);
        let mut heap = BinaryHeap::new();
        let n = nums.len();
        let mut d = vec![0i32; n + 1];
        let mut s = 0i32;
        let mut j = 0usize;

        for i in 0..n {
            s += d[i];
            while j < queries.len() && queries[j][0] as usize <= i {
                heap.push(queries[j][1]);
                j += 1;
            }
            while s < nums[i] && heap.peek().is_some_and(|&end| end >= i as i32) {
                s += 1;
                let end = heap.pop().unwrap() as usize;
                if end + 1 < d.len() {
                    d[end + 1] -= 1;
                }
            }
            if s < nums[i] {
                return -1;
            }
        }
        heap.len() as i32
    }
}
