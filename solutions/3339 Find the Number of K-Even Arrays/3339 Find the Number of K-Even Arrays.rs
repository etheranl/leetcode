// @desc see:https://leetcode.com/problems/find-the-number-of-k-even-arrays/description/

impl Solution {
    pub fn count_of_arrays(n: i32, m: i32, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n = n as usize;
        let k = k as usize;
        let cnt0 = (m / 2) as i64;
        let cnt1 = (m - m / 2) as i64;

        fn dfs(
            i: usize,
            j: isize,
            prev_parity: usize,
            n: usize,
            cnt0: i64,
            cnt1: i64,
            memo: &mut [Vec<[i64; 2]>],
        ) -> i64 {
            if j < 0 {
                return 0;
            }
            if i >= n {
                return if j == 0 { 1 } else { 0 };
            }
            let ju = j as usize;
            if memo[i][ju][prev_parity] != -1 {
                return memo[i][ju][prev_parity];
            }
            let a = cnt1 * dfs(i + 1, j, 1, n, cnt0, cnt1, memo) % MOD;
            let dec = ((prev_parity & 1) ^ 1) as isize;
            let b = cnt0 * dfs(i + 1, j - dec, 0, n, cnt0, cnt1, memo) % MOD;
            let res = (a + b) % MOD;
            memo[i][ju][prev_parity] = res;
            res
        }

        let mut memo = vec![vec![[-1i64; 2]; k + 1]; n];
        dfs(0, k as isize, 1, n, cnt0, cnt1, &mut memo) as i32
    }
}
