// @desc see:https://leetcode.com/problems/maximum-number-of-moves-to-kill-all-pawns/description/

use std::collections::VecDeque;

impl Solution {
    pub fn max_moves(kx: i32, ky: i32, positions: Vec<Vec<i32>>) -> i32 {
        const M: usize = 50;
        const DIRS: [(isize, isize); 8] = [
            (1, 2),
            (1, -2),
            (2, 1),
            (2, -1),
            (-1, 2),
            (-1, -2),
            (-2, 1),
            (-2, -1),
        ];

        let n = positions.len();
        let mut dist = vec![vec![vec![-1i32; M]; M]; n + 1];

        for i in 0..=n {
            let (sx, sy) = if i < n {
                (positions[i][0] as usize, positions[i][1] as usize)
            } else {
                (kx as usize, ky as usize)
            };
            let mut q = VecDeque::new();
            q.push_back((sx, sy));
            dist[i][sx][sy] = 0;

            let mut step = 1;
            while !q.is_empty() {
                for _ in 0..q.len() {
                    let (x1, y1) = q.pop_front().unwrap();
                    for &(dx, dy) in &DIRS {
                        let x2 = x1 as isize + dx;
                        let y2 = y1 as isize + dy;
                        if x2 >= 0 && x2 < M as isize && y2 >= 0 && y2 < M as isize {
                            let (nx, ny) = (x2 as usize, y2 as usize);
                            if dist[i][nx][ny] == -1 {
                                dist[i][nx][ny] = step;
                                q.push_back((nx, ny));
                            }
                        }
                    }
                }
                step += 1;
            }
        }

        fn dfs(
            last: usize,
            state: usize,
            turn: usize,
            positions: &[Vec<i32>],
            dist: &[Vec<Vec<i32>>],
            memo: &mut [Vec<[i32; 2]>],
        ) -> i32 {
            if state == 0 {
                return 0;
            }
            if memo[last][state][turn] != -1 {
                return memo[last][state][turn];
            }
            let mut res = if turn == 0 { i32::MAX } else { 0 };
            for (i, p) in positions.iter().enumerate() {
                if ((state >> i) & 1) == 1 {
                    let t = dfs(i, state ^ (1 << i), turn ^ 1, positions, dist, memo)
                        + dist[last][p[0] as usize][p[1] as usize];
                    if turn == 1 {
                        res = res.max(t);
                    } else {
                        res = res.min(t);
                    }
                }
            }
            memo[last][state][turn] = res;
            res
        }

        let mut memo = vec![vec![[-1i32; 2]; 1 << n]; n + 1];
        dfs(n, (1 << n) - 1, 1, &positions, &dist, &mut memo)
    }
}
