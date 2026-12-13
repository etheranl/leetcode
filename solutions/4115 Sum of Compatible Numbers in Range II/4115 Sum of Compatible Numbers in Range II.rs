// @desc see:https://leetcode.com/problems/sum-of-compatible-numbers-in-range-ii/description/

impl Solution {
    pub fn sum_of_good_integers(n: i64, k: i64) -> i32 {
        const MOD: i64 = 1_000_000_007;

        fn dfs(
            i: isize,
            lim: bool,
            num: i64,
            n: i64,
            memo: &mut [[[i64; 2]; 2]; 64],
        ) -> (i64, i64) {
            if i < 0 {
                return (1, 0);
            }
            let idx = i as usize;
            let j = usize::from(lim);
            if memo[idx][j][0] != -1 {
                return (memo[idx][j][0], memo[idx][j][1]);
            }
            let up = if lim { (num >> idx) & 1 } else { 1 };
            let pow2 = ((1u64 << idx) % (MOD as u64)) as i64;
            let mut cnt = 0i64;
            let mut s = 0i64;
            for cur in 0..=up {
                if ((n >> idx) & 1) == 1 && cur == 1 {
                    continue;
                }
                let (cnt1, s1) = dfs(i - 1, lim && cur == up, num, n, memo);
                cnt = (cnt + cnt1) % MOD;
                s = (s + s1 + cnt1 * pow2 % MOD * cur) % MOD;
            }
            memo[idx][j] = [cnt, s];
            (cnt, s)
        }

        fn calc(x: i64, m: usize, n: i64) -> i64 {
            let mut memo = [[[-1i64; 2]; 2]; 64];
            dfs(m as isize - 1, true, x, n, &mut memo).1
        }

        let lo = 1i64.max(n - k);
        let hi = n + k;
        let m = 64 - (hi as u64).leading_zeros() as usize;
        let right = calc(hi, m, n);
        let left = calc(lo - 1, m, n);
        ((right - left + MOD) % MOD) as i32
    }
}
