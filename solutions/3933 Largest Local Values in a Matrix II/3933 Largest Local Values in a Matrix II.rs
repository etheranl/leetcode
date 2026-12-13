// @desc see:https://leetcode.com/problems/largest-local-values-in-a-matrix-ii/description/

impl Solution {
    pub fn count_local_maximums(matrix: Vec<Vec<i32>>) -> i32 {
        let n = matrix.len();
        let m = matrix[0].len();
        let wn = (usize::BITS - n.leading_zeros()) as usize;
        let wm = (usize::BITS - m.leading_zeros()) as usize;

        let mut st: Vec<Vec<Vec<i32>>> = vec![vec![Vec::new(); wm]; wn];
        st[0][0] = matrix.iter().flat_map(|row| row.iter().copied()).collect();

        for k2 in 1..wm {
            let cols = m - (1 << k2) + 1;
            let prev_cols = m - (1 << (k2 - 1)) + 1;
            let shift = 1 << (k2 - 1);
            let mut cur = vec![0; n * cols];
            let prev = &st[0][k2 - 1];
            for i in 0..n {
                for j in 0..cols {
                    cur[i * cols + j] = prev[i * prev_cols + j].max(prev[i * prev_cols + j + shift]);
                }
            }
            st[0][k2] = cur;
        }

        for k1 in 1..wn {
            let rows = n - (1 << k1) + 1;
            let shift = 1 << (k1 - 1);
            for k2 in 0..wm {
                let cols = m - (1 << k2) + 1;
                let mut cur = vec![0; rows * cols];
                let prev = &st[k1 - 1][k2];
                for i in 0..rows {
                    for j in 0..cols {
                        cur[i * cols + j] =
                            prev[i * cols + j].max(prev[(i + shift) * cols + j]);
                    }
                }
                st[k1][k2] = cur;
            }
        }

        let query = |r1: isize, c1: isize, r2: isize, c2: isize| -> i32 {
            let r1 = r1.max(0) as usize;
            let c1 = c1.max(0) as usize;
            let r2 = r2.min(n as isize) as usize;
            let c2 = c2.min(m as isize) as usize;
            let k1 = (usize::BITS - (r2 - r1).leading_zeros() - 1) as usize;
            let k2 = (usize::BITS - (c2 - c1).leading_zeros() - 1) as usize;
            let h = 1 << k1;
            let w = 1 << k2;
            let cols = m - w + 1;
            let table = &st[k1][k2];
            table[r1 * cols + c1]
                .max(table[(r2 - h) * cols + c1])
                .max(table[r1 * cols + (c2 - w)])
                .max(table[(r2 - h) * cols + (c2 - w)])
        };

        let mut ans = 0;
        for i in 0..n {
            for j in 0..m {
                let x = matrix[i][j] as isize;
                if x > 0 {
                    let ii = i as isize;
                    let jj = j as isize;
                    let mx = query(ii - x, jj - x + 1, ii + x + 1, jj + x)
                        .max(query(ii - x + 1, jj - x, ii + x, jj + x + 1));
                    if mx <= x as i32 {
                        ans += 1;
                    }
                }
            }
        }
        ans
    }
}
