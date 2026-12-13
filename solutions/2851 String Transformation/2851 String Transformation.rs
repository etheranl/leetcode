// @desc see:https://leetcode.com/problems/string-transformation/description/

impl Solution {
    pub fn number_of_ways(s: String, t: String, k: i64) -> i32 {
        const MOD: i64 = 1_000_000_007;

        fn get_z(s: &[u8]) -> Vec<usize> {
            let n = s.len();
            let mut z = vec![0usize; n];
            let (mut left, mut right) = (0usize, 0usize);
            for i in 1..n {
                if i <= right && z[i - left] <= right - i {
                    z[i] = z[i - left];
                } else {
                    let mut zi = (right + 1).saturating_sub(i);
                    while i + zi < n && s[i + zi] == s[zi] {
                        zi += 1;
                    }
                    z[i] = zi;
                }
                if i + z[i] > right + 1 {
                    left = i;
                    right = i + z[i] - 1;
                }
            }
            z
        }

        fn mat_mul(a: &[[i64; 2]; 2], b: &[[i64; 2]; 2]) -> [[i64; 2]; 2] {
            let mut r = [[0i64; 2]; 2];
            for i in 0..2 {
                for j in 0..2 {
                    for k in 0..2 {
                        r[i][j] = (r[i][j] + a[i][k] * b[k][j]) % MOD;
                    }
                }
            }
            r
        }

        fn mat_pow(mut a: [[i64; 2]; 2], mut y: i64) -> [[i64; 2]; 2] {
            let mut r = [[1, 0], [0, 1]];
            while y > 0 {
                if y & 1 == 1 {
                    r = mat_mul(&r, &a);
                }
                a = mat_mul(&a, &a);
                y >>= 1;
            }
            r
        }

        let n = s.len();
        let n64 = n as i64;
        let dp = mat_pow(
            [[0, 1], [(n64 - 1).rem_euclid(MOD), (n64 - 2).rem_euclid(MOD)]],
            k,
        )[0];

        let mut full = Vec::with_capacity(3 * n);
        full.extend_from_slice(s.as_bytes());
        full.extend_from_slice(t.as_bytes());
        full.extend_from_slice(t.as_bytes());
        let z = get_z(&full);

        let mut result = 0i64;
        for i in n..(2 * n) {
            if z[i] >= n {
                let add = if i == n { dp[0] } else { dp[1] };
                result = (result + add) % MOD;
            }
        }
        result as i32
    }
}
