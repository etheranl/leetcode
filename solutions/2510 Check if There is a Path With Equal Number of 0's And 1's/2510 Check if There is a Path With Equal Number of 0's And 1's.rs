// @desc see:https://leetcode.com/problems/check-if-there-is-a-path-with-equal-number-of-0s-and-1s/description/

impl Solution {
    pub fn is_there_a_path(grid: Vec<Vec<i32>>) -> bool {
        let m = grid.len();
        let n = grid[0].len();
        let total = m + n - 1;
        if total % 2 == 1 {
            return false;
        }
        let s = total >> 1;
        let stride_k = s + 1;
        let stride_j = n * stride_k;
        let mut f = vec![0u8; m * stride_j];

        fn dfs(
            i: usize,
            j: usize,
            k: usize,
            m: usize,
            n: usize,
            s: usize,
            stride_j: usize,
            stride_k: usize,
            grid: &[Vec<i32>],
            f: &mut [u8],
        ) -> bool {
            if i >= m || j >= n {
                return false;
            }
            let k = k + grid[i][j] as usize;
            if k > s || i + j + 1 - k > s {
                return false;
            }
            let idx = i * stride_j + j * stride_k + k;
            if f[idx] != 0 {
                return f[idx] == 1;
            }
            f[idx] = 2;
            if i == m - 1 && j == n - 1 {
                let res = k == s;
                if res {
                    f[idx] = 1;
                }
                return res;
            }
            let res = dfs(i + 1, j, k, m, n, s, stride_j, stride_k, grid, f)
                || dfs(i, j + 1, k, m, n, s, stride_j, stride_k, grid, f);
            if res {
                f[idx] = 1;
            }
            res
        }

        dfs(0, 0, 0, m, n, s, stride_j, stride_k, &grid, &mut f)
    }
}
