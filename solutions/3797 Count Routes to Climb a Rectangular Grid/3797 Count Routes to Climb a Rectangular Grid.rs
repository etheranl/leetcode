// @desc see:https://leetcode.com/problems/count-routes-to-climb-a-rectangular-grid/description/

impl Solution {
    pub fn number_of_routes(grid: Vec<String>, d: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let m = grid[0].len();
        let d = d as usize;
        let mut sum_f = vec![0i64; m + 1];
        let mut sum = vec![0i64; m + 1];

        for (i, row) in grid.iter().enumerate() {
            let bytes = row.as_bytes();
            for (j, &ch) in bytes.iter().enumerate() {
                if ch == b'#' {
                    sum_f[j + 1] = sum_f[j];
                } else if i == 0 {
                    sum_f[j + 1] = (sum_f[j] + 1) % MOD;
                } else {
                    let hi = (j + d).min(m);
                    let lo = (j + 1).saturating_sub(d);
                    sum_f[j + 1] = (sum_f[j] + sum[hi] - sum[lo]).rem_euclid(MOD);
                }
            }
            for (j, &ch) in bytes.iter().enumerate() {
                if ch == b'#' {
                    sum[j + 1] = sum[j];
                } else {
                    let hi = (j + d + 1).min(m);
                    let lo = j.saturating_sub(d);
                    sum[j + 1] = (sum[j] + sum_f[hi] - sum_f[lo]).rem_euclid(MOD);
                }
            }
        }

        sum[m].rem_euclid(MOD) as i32
    }
}
