// @desc see:https://leetcode.com/problems/maximum-capacity-within-budget/description/

use std::collections::BinaryHeap;

impl Solution {
    pub fn max_capacity(costs: Vec<i32>, capacity: Vec<i32>, budget: i32) -> i32 {
        let mut arr: Vec<(i32, i32)> = costs
            .into_iter()
            .zip(capacity)
            .filter(|&(c, _)| c < budget)
            .collect();
        if arr.is_empty() {
            return 0;
        }
        arr.sort_unstable();

        let mut alive = vec![true; arr.len()];
        let mut heap = BinaryHeap::with_capacity(arr.len());
        for (idx, &(_, cap)) in arr.iter().enumerate() {
            heap.push((cap, idx));
        }

        let mut ans = heap.peek().unwrap().0;
        let (mut i, mut j) = (0, arr.len() - 1);
        let budget = budget as i64;
        while i < j {
            alive[i] = false;
            while i < j && arr[i].0 as i64 + arr[j].0 as i64 >= budget {
                alive[j] = false;
                j -= 1;
            }
            while let Some(&(_, idx)) = heap.peek() {
                if !alive[idx] {
                    heap.pop();
                } else {
                    break;
                }
            }
            if let Some(&(cap, _)) = heap.peek() {
                ans = ans.max(arr[i].1 + cap);
            }
            i += 1;
        }
        ans
    }
}
