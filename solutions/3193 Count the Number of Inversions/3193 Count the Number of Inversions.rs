// @desc see:https://leetcode.com/problems/count-the-number-of-inversions/description/

impl Solution {
    pub fn number_of_permutations(n: i32, requirements: Vec<Vec<i32>>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n = n as usize;
        let mut req = vec![-1i32; n];
        for r in requirements {
            req[r[0] as usize] = r[1];
        }
        if req[0] > 0 {
            return 0;
        }
        req[0] = 0;
        let m = *req.iter().max().unwrap() as usize;
        let mut f = vec![vec![0i64; m + 1]; n];
        f[0][0] = 1;
        for i in 1..n {
            let (l, r) = if req[i] >= 0 {
                let v = req[i] as usize;
                (v, v)
            } else {
                (0, m)
            };
            for j in l..=r {
                for k in 0..=i.min(j) {
                    f[i][j] = (f[i][j] + f[i - 1][j - k]) % MOD;
                }
            }
        }
        f[n - 1][req[n - 1] as usize] as i32
    }
}
