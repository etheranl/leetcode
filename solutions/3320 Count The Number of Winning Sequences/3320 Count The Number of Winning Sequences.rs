// @desc see:https://leetcode.com/problems/count-the-number-of-winning-sequences/description/

impl Solution {
    pub fn count_winning_sequences(s: String) -> i32 {
        const MOD: i32 = 1_000_000_007;
        let s = s.as_bytes();
        let n = s.len();

        fn code(b: u8) -> usize {
            match b {
                b'W' => 1,
                b'E' => 2,
                _ => 0,
            }
        }

        fn calc(x: usize, y: usize) -> isize {
            if x == y {
                0
            } else if x < y {
                if x == 0 && y == 2 { 1 } else { -1 }
            } else if x == 2 && y == 0 {
                -1
            } else {
                1
            }
        }

        fn dfs(
            i: usize,
            j: usize,
            k: usize,
            s: &[u8],
            memo: &mut [Vec<[i32; 4]>],
        ) -> i32 {
            let n = s.len();
            if (n - i) as isize <= j as isize - n as isize {
                return 0;
            }
            if i >= n {
                return if j < n { 1 } else { 0 };
            }
            if memo[i][j][k] != -1 {
                return memo[i][j][k];
            }
            let mut ans = 0;
            for l in 0..3 {
                if l == k {
                    continue;
                }
                let nj = (j as isize + calc(code(s[i]), l)) as usize;
                ans = (ans + dfs(i + 1, nj, l, s, memo)) % MOD;
            }
            memo[i][j][k] = ans;
            ans
        }

        let mut memo = vec![vec![[-1i32; 4]; 2 * n + 1]; n];
        dfs(0, n, 3, s, &mut memo)
    }
}
