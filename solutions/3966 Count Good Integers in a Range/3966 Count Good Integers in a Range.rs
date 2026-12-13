// @desc see:https://leetcode.com/problems/count-good-integers-in-a-range/description/

impl Solution {
    pub fn good_integers(l: i64, r: i64, k: i32) -> i64 {
        let low_s = l.to_string().into_bytes();
        let high_s = r.to_string().into_bytes();
        let n = high_s.len();
        let diff_lh = n - low_s.len();
        let mut memo = vec![[-1i64; 10]; n];

        fn dfs(
            i: usize,
            pre: usize,
            limit_low: bool,
            limit_high: bool,
            low_s: &[u8],
            high_s: &[u8],
            diff_lh: usize,
            k: i32,
            memo: &mut Vec<[i64; 10]>,
        ) -> i64 {
            if i == high_s.len() {
                return 1;
            }
            if !limit_low && !limit_high && memo[i][pre] >= 0 {
                return memo[i][pre];
            }

            let lo = if limit_low && i >= diff_lh {
                (low_s[i - diff_lh] - b'0') as i32
            } else {
                0
            };
            let hi = if limit_high {
                (high_s[i] - b'0') as i32
            } else {
                9
            };

            let mut res = 0i64;
            let mut d = lo;
            if limit_low && i < diff_lh {
                res = dfs(i + 1, 0, true, false, low_s, high_s, diff_lh, k, memo);
                d = 1;
            }

            let is_first = limit_low && i <= diff_lh;
            for digit in d..=hi {
                if is_first || (digit - pre as i32).abs() <= k {
                    res += dfs(
                        i + 1,
                        digit as usize,
                        limit_low && digit == lo,
                        limit_high && digit == hi,
                        low_s,
                        high_s,
                        diff_lh,
                        k,
                        memo,
                    );
                }
            }

            if !limit_low && !limit_high {
                memo[i][pre] = res;
            }
            res
        }

        dfs(0, 0, true, true, &low_s, &high_s, diff_lh, k, &mut memo)
    }
}
