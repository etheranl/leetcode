// @desc see:https://leetcode.com/problems/minimum-time-to-break-locks-ii/description/

impl Solution {
    pub fn find_minimum_time(strength: Vec<i32>) -> i32 {
        let n = strength.len();
        let mut cost = vec![vec![0i64; n + 1]; n + 1];
        for i in 0..n {
            for j in 0..n {
                cost[i + 1][j + 1] = ((strength[i] as i64) + j as i64) / (j as i64 + 1);
            }
        }

        let mut row_pot = vec![0i64; n + 1];
        let mut col_pot = vec![0i64; n + 1];
        let mut assign = vec![0usize; n + 1];
        let mut parent = vec![0usize; n + 1];

        for row in 1..=n {
            assign[0] = row;
            let mut col = 0usize;
            let mut min_col = vec![i64::MAX / 4; n + 1];
            let mut visited = vec![false; n + 1];

            loop {
                visited[col] = true;
                let cur_row = assign[col];
                let mut delta = i64::MAX / 4;
                let mut next_col = 0usize;

                for j in 1..=n {
                    if !visited[j] {
                        let reduced = cost[cur_row][j] - row_pot[cur_row] - col_pot[j];
                        if reduced < min_col[j] {
                            min_col[j] = reduced;
                            parent[j] = col;
                        }
                        if min_col[j] < delta {
                            delta = min_col[j];
                            next_col = j;
                        }
                    }
                }

                for j in 0..=n {
                    if visited[j] {
                        row_pot[assign[j]] += delta;
                        col_pot[j] -= delta;
                    } else {
                        min_col[j] -= delta;
                    }
                }

                col = next_col;
                if assign[col] == 0 {
                    break;
                }
            }

            while col != 0 {
                let prev_col = parent[col];
                assign[col] = assign[prev_col];
                col = prev_col;
            }
        }

        (-col_pot[0]) as i32
    }
}
