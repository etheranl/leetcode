// @desc see:https://leetcode.com/problems/minimum-operations-to-achieve-at-least-k-peaks/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_operations(nums: Vec<i32>, k: i32) -> i32 {
        let n = nums.len();
        let mut k = k as usize;
        if 2 * k > n {
            return -1;
        }
        if k == 0 {
            return 0;
        }

        let mut removed = vec![false; n];
        let mut left = vec![0usize; n];
        let mut right = vec![0usize; n];
        let mut cost = vec![0_i64; n];
        let mut heap = BinaryHeap::with_capacity(n);

        for i in 0..n {
            let l = (i + n - 1) % n;
            let r = (i + 1) % n;
            left[i] = l;
            right[i] = r;
            let need = (nums[l].max(nums[r]) as i64) + 1 - nums[i] as i64;
            cost[i] = need.max(0);
            heap.push(Reverse((cost[i], i)));
        }

        let mut result = 0_i64;
        while let Some(Reverse((c, i))) = heap.pop() {
            if removed[i] || c != cost[i] {
                continue;
            }
            result += c;
            k -= 1;
            if k == 0 {
                break;
            }
            let l = left[i];
            let r = right[i];
            cost[i] = cost[l] + cost[r] - cost[i];
            heap.push(Reverse((cost[i], i)));
            removed[l] = true;
            removed[r] = true;
            let nl = left[l];
            let nr = right[r];
            left[i] = nl;
            right[i] = nr;
            right[nl] = i;
            left[nr] = i;
        }

        result as i32
    }
}
