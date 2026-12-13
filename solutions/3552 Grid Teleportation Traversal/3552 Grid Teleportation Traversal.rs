// @desc see:https://leetcode.com/problems/grid-teleportation-traversal/description/

use std::collections::{HashMap, VecDeque};

impl Solution {
    pub fn min_moves(matrix: Vec<String>) -> i32 {
        let grid: Vec<&[u8]> = matrix.iter().map(|s| s.as_bytes()).collect();
        let m = grid.len();
        let n = grid[0].len();

        let mut portals: HashMap<u8, Vec<(usize, usize)>> = HashMap::new();
        for (i, row) in grid.iter().enumerate() {
            for (j, &c) in row.iter().enumerate() {
                if c.is_ascii_alphabetic() {
                    portals.entry(c).or_default().push((i, j));
                }
            }
        }

        const INF: i32 = 1 << 30;
        let mut dist = vec![vec![INF; n]; m];
        dist[0][0] = 0;

        let mut q = VecDeque::new();
        q.push_back((0usize, 0usize));
        let dirs = [-1isize, 0, 1, 0, -1];

        while let Some((i, j)) = q.pop_front() {
            let d = dist[i][j];
            if i == m - 1 && j == n - 1 {
                return d;
            }
            if let Some(list) = portals.remove(&grid[i][j]) {
                for (x, y) in list {
                    if d < dist[x][y] {
                        dist[x][y] = d;
                        q.push_front((x, y));
                    }
                }
            }
            for k in 0..4 {
                let nx = i as isize + dirs[k];
                let ny = j as isize + dirs[k + 1];
                if nx >= 0 && nx < m as isize && ny >= 0 && ny < n as isize {
                    let (nx, ny) = (nx as usize, ny as usize);
                    if grid[nx][ny] != b'#' && d + 1 < dist[nx][ny] {
                        dist[nx][ny] = d + 1;
                        q.push_back((nx, ny));
                    }
                }
            }
        }

        -1
    }
}
