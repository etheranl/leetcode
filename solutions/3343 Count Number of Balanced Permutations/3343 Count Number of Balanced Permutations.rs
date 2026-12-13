// @desc see:https://leetcode.com/problems/count-number-of-balanced-permutations/description/

impl Solution {
    pub fn count_balanced_permutations(num: String) -> i32 {
        const MX: usize = 81;
        const MOD: i64 = 1_000_000_007;

        let mut c = [[0i64; MX]; MX];
        c[0][0] = 1;
        for i in 1..MX {
            c[i][0] = 1;
            for j in 1..=i {
                c[i][j] = (c[i - 1][j] + c[i - 1][j - 1]) % MOD;
            }
        }

        let mut cnt = [0usize; 10];
        let mut s = 0usize;
        for &ch in num.as_bytes() {
            let d = (ch - b'0') as usize;
            cnt[d] += 1;
            s += d;
        }
        if s % 2 != 0 {
            return 0;
        }

        let n = num.len();
        let m = n / 2 + 1;
        let mut memo = vec![vec![vec![vec![-1i64; m + 1]; m]; s / 2 + 1]; 10];

        fn dfs(
            i: usize,
            j: usize,
            a: usize,
            b: usize,
            cnt: &[usize; 10],
            c: &[[i64; MX]; MX],
            memo: &mut [Vec<Vec<Vec<i64>>>],
        ) -> i64 {
            if i > 9 {
                return if j == 0 && a == 0 && b == 0 { 1 } else { 0 };
            }
            if a == 0 && j > 0 {
                return 0;
            }
            if memo[i][j][a][b] != -1 {
                return memo[i][j][a][b];
            }
            let mut ans = 0i64;
            for l in 0..=cnt[i].min(a) {
                let r = cnt[i] - l;
                if r <= b && l * i <= j {
                    let ways = c[a][l] * c[b][r] % MOD;
                    let sub = dfs(i + 1, j - l * i, a - l, b - r, cnt, c, memo);
                    ans = (ans + ways * sub % MOD) % MOD;
                }
            }
            memo[i][j][a][b] = ans;
            ans
        }

        dfs(0, s / 2, n / 2, (n + 1) / 2, &cnt, &c, &mut memo) as i32
    }
}
