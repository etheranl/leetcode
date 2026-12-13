// @desc see:https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-iii/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_cost(m: i32, n: i32, penalty: Vec<Vec<i32>>) -> i64 {
        const INF: i64 = 1 << 60;
        let (m, n) = (m as usize, n as usize);
        let mut dist = vec![vec![[INF; 2]; n]; m];
        dist[0][0][1] = 1;

        let mut pq = BinaryHeap::new();
        pq.push(Reverse((1i64, 0usize, 0usize, 1usize)));

        const DIRS: [(isize, isize); 4] = [(-1, 0), (0, 1), (0, -1), (1, 0)];

        while let Some(Reverse((d, i, j, k))) = pq.pop() {
            if i == m - 1 && j == n - 1 {
                return d;
            }
            if d > dist[i][j][k] {
                continue;
            }

            let p = penalty[i][j] as i64;
            let nd = d + p;
            if nd < dist[i][j][k ^ 1] {
                dist[i][j][k ^ 1] = nd;
                pq.push(Reverse((nd, i, j, k ^ 1)));
            }

            for (idx, &(di, dj)) in DIRS.iter().enumerate() {
                let x = i as isize + di;
                let y = j as isize + dj;
                if x >= 0 && x < m as isize && y >= 0 && y < n as isize {
                    let (xu, yu) = (x as usize, y as usize);
                    let nd = d + (xu as i64 + 1) * (yu as i64 + 1) + (((idx & 1) ^ k) as i64) * p;
                    if nd < dist[xu][yu][k ^ 1] {
                        dist[xu][yu][k ^ 1] = nd;
                        pq.push(Reverse((nd, xu, yu, k ^ 1)));
                    }
                }
            }
        }

        -1
    }
}
