// @desc see:https://leetcode.com/problems/remove-all-ones-with-row-and-column-flips-ii/description/

use std::collections::{HashSet, VecDeque};

impl Solution {
    pub fn remove_ones(grid: Vec<Vec<i32>>) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        let mut state = 0usize;
        for (i, row) in grid.iter().enumerate() {
            for (j, &v) in row.iter().enumerate() {
                if v == 1 {
                    state |= 1 << (i * n + j);
                }
            }
        }
        let mut q = VecDeque::new();
        let mut vis = HashSet::new();
        q.push_back(state);
        vis.insert(state);
        let mut ans = 0;
        while !q.is_empty() {
            for _ in 0..q.len() {
                let cur = q.pop_front().unwrap();
                if cur == 0 {
                    return ans;
                }
                for i in 0..m {
                    for j in 0..n {
                        if (cur >> (i * n + j)) & 1 == 0 {
                            continue;
                        }
                        let mut nxt = cur;
                        for r in 0..m {
                            nxt &= !(1 << (r * n + j));
                        }
                        for c in 0..n {
                            nxt &= !(1 << (i * n + c));
                        }
                        if vis.insert(nxt) {
                            q.push_back(nxt);
                        }
                    }
                }
            }
            ans += 1;
        }
        -1
    }
}
