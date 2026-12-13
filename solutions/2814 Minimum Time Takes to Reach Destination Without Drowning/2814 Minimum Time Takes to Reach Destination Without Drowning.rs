// @desc see:https://leetcode.com/problems/minimum-time-takes-to-reach-destination-without-drowning/description/

use std::collections::VecDeque;

impl Solution {
    pub fn minimum_seconds(land: Vec<Vec<String>>) -> i32 {
        let m = land.len();
        let n = land[0].len();
        let mut vis = vec![vec![false; n]; m];
        let mut g = vec![vec![i32::MAX; n]; m];
        let mut q = VecDeque::new();
        let mut si = 0;
        let mut sj = 0;
        for (i, row) in land.iter().enumerate() {
            for (j, c) in row.iter().enumerate() {
                if c == "*" {
                    q.push_back((i, j));
                    vis[i][j] = true;
                } else if c == "S" {
                    si = i;
                    sj = j;
                }
            }
        }
        let dirs = [-1isize, 0, 1, 0, -1];
        let mut t = 0;
        while !q.is_empty() {
            for _ in 0..q.len() {
                let (i, j) = q.pop_front().unwrap();
                g[i][j] = t;
                for d in 0..4 {
                    let x = i as isize + dirs[d];
                    let y = j as isize + dirs[d + 1];
                    if x >= 0 && x < m as isize && y >= 0 && y < n as isize {
                        let (x, y) = (x as usize, y as usize);
                        if !vis[x][y] && (land[x][y] == "." || land[x][y] == "S") {
                            vis[x][y] = true;
                            q.push_back((x, y));
                        }
                    }
                }
            }
            t += 1;
        }

        vis.iter_mut().for_each(|row| row.fill(false));
        vis[si][sj] = true;
        q.push_back((si, sj));
        t = 0;
        while !q.is_empty() {
            for _ in 0..q.len() {
                let (i, j) = q.pop_front().unwrap();
                if land[i][j] == "D" {
                    return t;
                }
                for d in 0..4 {
                    let x = i as isize + dirs[d];
                    let y = j as isize + dirs[d + 1];
                    if x >= 0 && x < m as isize && y >= 0 && y < n as isize {
                        let (x, y) = (x as usize, y as usize);
                        if !vis[x][y]
                            && g[x][y] > t + 1
                            && (land[x][y] == "." || land[x][y] == "D")
                        {
                            vis[x][y] = true;
                            q.push_back((x, y));
                        }
                    }
                }
            }
            t += 1;
        }
        -1
    }
}
