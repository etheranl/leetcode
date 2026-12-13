// @desc see:https://leetcode.com/problems/number-of-beautiful-integers-in-the-range/description/

impl Solution {
    pub fn number_of_beautiful_integers(low: i32, high: i32, k: i32) -> i32 {
        fn dfs(
            pos: usize,
            rem: usize,
            diff: usize,
            lead: bool,
            limit: bool,
            s: &[u8],
            k: usize,
            memo: &mut [Vec<Vec<i32>>],
        ) -> i32 {
            if pos >= s.len() {
                return i32::from(rem == 0 && diff == 10);
            }
            if !lead && !limit && memo[pos][rem][diff] != -1 {
                return memo[pos][rem][diff];
            }
            let up = if limit { (s[pos] - b'0') as usize } else { 9 };
            let mut ans = 0;
            for i in 0..=up {
                let next_limit = limit && i == up;
                if i == 0 && lead {
                    ans += dfs(pos + 1, rem, diff, true, next_limit, s, k, memo);
                } else {
                    let nxt = if i % 2 == 0 { diff - 1 } else { diff + 1 };
                    ans += dfs(
                        pos + 1,
                        (rem * 10 + i) % k,
                        nxt,
                        false,
                        next_limit,
                        s,
                        k,
                        memo,
                    );
                }
            }
            if !lead && !limit {
                memo[pos][rem][diff] = ans;
            }
            ans
        }

        let ku = k as usize;
        let s_high = high.to_string().into_bytes();
        let mut memo = vec![vec![vec![-1; 21]; ku]; s_high.len()];
        let a = dfs(0, 0, 10, true, true, &s_high, ku, &mut memo);

        let s_low = (low - 1).to_string().into_bytes();
        let mut memo = vec![vec![vec![-1; 21]; ku]; s_low.len()];
        let b = dfs(0, 0, 10, true, true, &s_low, ku, &mut memo);
        a - b
    }
}
