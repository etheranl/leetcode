// @desc see:https://leetcode.com/problems/sort-array-using-prefix-reversals/description/

use std::collections::{HashSet, VecDeque};

impl Solution {
    pub fn sort_array(nums: Vec<i32>, pre: Vec<i32>) -> i32 {
        let n = nums.len();
        let encode = |arr: &[i32]| -> u32 {
            arr.iter().fold(0u32, |acc, &x| acc * 8 + x as u32)
        };

        let target: u32 = (0..n).fold(0u32, |acc, i| acc * 8 + i as u32);
        let start = encode(&nums);
        if start == target {
            return 0;
        }

        let mut vis = HashSet::new();
        vis.insert(start);
        let mut q = VecDeque::new();
        q.push_back((nums, 0));

        while let Some((state, dist)) = q.pop_front() {
            let nd = dist + 1;
            for &x in &pre {
                let mut nxt = state.clone();
                nxt[..x as usize].reverse();
                let key = encode(&nxt);
                if key == target {
                    return nd;
                }
                if vis.insert(key) {
                    q.push_back((nxt, nd));
                }
            }
        }

        -1
    }
}
