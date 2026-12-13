// @desc see:https://leetcode.com/problems/sort-array-using-prefix-reversals-ii/description/

use std::cmp::Reverse;
use std::collections::{BinaryHeap, HashMap};

impl Solution {
    pub fn sort_array(nums: Vec<i32>, pre: Vec<i32>, cost: Vec<i32>) -> i32 {
        let n = nums.len();
        let start: Vec<u8> = nums.iter().map(|&x| x as u8).collect();
        let target: Vec<u8> = (0..n as u8).collect();

        let mut dist: HashMap<Vec<u8>, i32> = HashMap::new();
        dist.insert(start.clone(), 0);
        let mut pq = BinaryHeap::new();
        pq.push(Reverse((0, start)));

        while let Some(Reverse((d, x))) = pq.pop() {
            if d > *dist.get(&x).unwrap_or(&i32::MAX) {
                continue;
            }
            if x == target {
                return d;
            }

            for (&k, &c) in pre.iter().zip(cost.iter()) {
                let mut y = x.clone();
                y[..k as usize].reverse();
                let nd = d + c;
                if nd < *dist.get(&y).unwrap_or(&i32::MAX) {
                    dist.insert(y.clone(), nd);
                    pq.push(Reverse((nd, y)));
                }
            }
        }

        -1
    }
}
