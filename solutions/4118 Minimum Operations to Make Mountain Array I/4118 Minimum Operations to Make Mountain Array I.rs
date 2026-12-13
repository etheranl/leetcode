// @desc see:https://leetcode.com/problems/minimum-operations-to-make-mountain-array-i/description/

use std::collections::BinaryHeap;

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        if n < 3 {
            return -1;
        }

        let slope_trick = |forward: bool| -> (Vec<i64>, Vec<i64>) {
            let mut costs = vec![0i64; n];
            let mut peaks = vec![0i64; n];
            let mut max_heap = BinaryHeap::new();
            let mut cost = 0i64;
            for i in 0..n {
                let x = if forward { nums[i] } else { nums[n - 1 - i] } as i64;
                let mut y = x - i as i64;
                if y < 1 {
                    cost += 1 - y;
                    y = 1;
                }
                max_heap.push(y);
                max_heap.push(y);
                let mx = max_heap.pop().unwrap();
                cost += mx - y;
                costs[i] = cost;
                peaks[i] = mx + i as i64;
            }
            (costs, peaks)
        };

        let (left_cost, left_peak) = slope_trick(true);
        let (right_cost, right_peak) = slope_trick(false);
        let mut result = i64::MAX;
        for i in 1..n - 1 {
            let j = n - 1 - i;
            let cur = left_cost[i] + right_cost[j]
                - (left_peak[i].min(right_peak[j]) - nums[i] as i64);
            result = result.min(cur);
        }
        result as i32
    }
}
