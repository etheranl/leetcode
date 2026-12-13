// @desc see:https://leetcode.com/problems/minimum-moves-to-spread-stones-over-grid/description/

use std::collections::{HashSet, VecDeque};

impl Solution {
    pub fn minimum_moves(grid: Vec<Vec<i32>>) -> i32 {
        let mut start = [0u8; 9];
        for i in 0..3 {
            for j in 0..3 {
                start[i * 3 + j] = grid[i][j] as u8;
            }
        }
        let target = [1u8; 9];
        let mut q = VecDeque::from([start]);
        let mut vis = HashSet::from([start]);
        let dirs = [-1isize, 0, 1, 0, -1];
        let mut ans = 0;
        while !q.is_empty() {
            for _ in 0..q.len() {
                let cur = q.pop_front().unwrap();
                if cur == target {
                    return ans;
                }
                for i in 0..3 {
                    for j in 0..3 {
                        if cur[i * 3 + j] > 1 {
                            for d in 0..4 {
                                let x = i as isize + dirs[d];
                                let y = j as isize + dirs[d + 1];
                                if x >= 0 && x < 3 && y >= 0 && y < 3 {
                                    let idx = x as usize * 3 + y as usize;
                                    if cur[idx] < 2 {
                                        let mut nxt = cur;
                                        nxt[i * 3 + j] -= 1;
                                        nxt[idx] += 1;
                                        if vis.insert(nxt) {
                                            q.push_back(nxt);
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
            ans += 1;
        }
        ans
    }
}
