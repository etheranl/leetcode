// @desc see:https://leetcode.com/problems/number-of-zigzag-arrays-ii/description/

impl Solution {
    pub fn zig_zag_arrays(n: i32, l: i32, r: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let m = (r - l + 1) as usize;
        let size = 2 * m;
        let mut trans = vec![vec![0i64; size]; size];

        for x in 0..m {
            for y in 0..x {
                trans[y][m + x] = 1;
            }
        }
        for x in 0..m {
            for y in (x + 1)..m {
                trans[m + y][x] = 1;
            }
        }

        fn mul_mat(a: &[Vec<i64>], b: &[Vec<i64>]) -> Vec<Vec<i64>> {
            const MOD: i64 = 1_000_000_007;
            let n = a.len();
            let mut res = vec![vec![0i64; n]; n];
            for i in 0..n {
                for k in 0..n {
                    let aik = a[i][k];
                    if aik == 0 {
                        continue;
                    }
                    for j in 0..n {
                        if b[k][j] != 0 {
                            res[i][j] = (res[i][j] + aik * b[k][j]) % MOD;
                        }
                    }
                }
            }
            res
        }

        fn matrix_pow(mut mat: Vec<Vec<i64>>, mut exp: u64) -> Vec<Vec<i64>> {
            let n = mat.len();
            let mut res = vec![vec![0i64; n]; n];
            for i in 0..n {
                res[i][i] = 1;
            }
            while exp > 0 {
                if exp & 1 == 1 {
                    res = mul_mat(&res, &mat);
                }
                mat = mul_mat(&mat, &mat);
                exp >>= 1;
            }
            res
        }

        let power = matrix_pow(trans, (n - 1) as u64);
        let mut ans = 0i64;
        for row in &power {
            for &val in row {
                ans = (ans + val) % MOD;
            }
        }
        ans as i32
    }
}
