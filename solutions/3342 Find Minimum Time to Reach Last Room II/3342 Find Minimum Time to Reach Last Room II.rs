// @desc see:https://leetcode.com/problems/find-minimum-time-to-reach-last-room-ii/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_time_to_reach(move_time: Vec<Vec<i32>>) -> i32 {
        let (n, m) = (move_time.len(), move_time[0].len());
        let mut dist = vec![vec![i32::MAX; m]; n];
        dist[0][0] = 0;

        let mut pq = BinaryHeap::new();
        pq.push(Reverse((0, 0usize, 0usize)));
        const DIRS: [(isize, isize); 4] = [(-1, 0), (0, 1), (1, 0), (0, -1)];

        while let Some(Reverse((d, i, j))) = pq.pop() {
            if i == n - 1 && j == m - 1 {
                return d;
            }
            if d > dist[i][j] {
                continue;
            }
            for &(di, dj) in &DIRS {
                let x = i as isize + di;
                let y = j as isize + dj;
                if x >= 0 && x < n as isize && y >= 0 && y < m as isize {
                    let (x, y) = (x as usize, y as usize);
                    let t = move_time[x][y].max(d) + ((i + j) % 2) as i32 + 1;
                    if dist[x][y] > t {
                        dist[x][y] = t;
                        pq.push(Reverse((t, x, y)));
                    }
                }
            }
        }
        unreachable!()
    }
}
