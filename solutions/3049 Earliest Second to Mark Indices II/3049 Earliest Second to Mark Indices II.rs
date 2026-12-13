// @desc see:https://leetcode.com/problems/earliest-second-to-mark-indices-ii/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn earliest_second_to_mark_indices(nums: Vec<i32>, change_indices: Vec<i32>) -> i32 {
        let n = nums.len();
        let m = change_indices.len();
        let mut first_idx = vec![usize::MAX; n];
        for i in (0..m).rev() {
            let idx = change_indices[i] as usize - 1;
            if nums[idx] > 0 {
                first_idx[idx] = i;
            }
        }
        let mut total = n as i64;
        let mut min_ops = n as i64;
        for i in 0..n {
            total += nums[i] as i64;
            min_ops += if first_idx[i] != usize::MAX {
                1
            } else {
                nums[i] as i64
            };
        }
        let check = |t: usize| -> bool {
            let mut min_heap: BinaryHeap<Reverse<i64>> = BinaryHeap::new();
            let mut saved = 0i64;
            let mut cnt = 0i64;
            for i in (0..t).rev() {
                let idx = change_indices[i] as usize - 1;
                if first_idx[idx] != i {
                    cnt += 1;
                    continue;
                }
                let val = nums[idx] as i64;
                min_heap.push(Reverse(val));
                saved += val;
                if cnt > 0 {
                    cnt -= 1;
                } else {
                    cnt += 1;
                    saved -= min_heap.pop().unwrap().0;
                }
            }
            total - (saved + min_heap.len() as i64) <= cnt
        };

        let mut left = min_ops;
        let mut right = m as i64;
        while left <= right {
            let mid = left + (right - left) / 2;
            if check(mid as usize) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }
        if left <= m as i64 { left as i32 } else { -1 }
    }
}
