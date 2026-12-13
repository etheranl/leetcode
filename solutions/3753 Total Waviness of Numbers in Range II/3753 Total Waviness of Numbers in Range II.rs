// @desc see:https://leetcode.com/problems/total-waviness-of-numbers-in-range-ii/description/

impl Solution {
    pub fn total_waviness(num1: i64, num2: i64) -> i64 {
        fn dfs(
            s: &[u8],
            pos: usize,
            prev2: usize,
            prev1: usize,
            started: usize,
            limit: bool,
            memo: &mut [[[[Option<(i64, i64)>; 2]; 11]; 11]; 20],
        ) -> (i64, i64) {
            if pos == s.len() {
                return (started as i64, 0);
            }
            if !limit {
                if let Some(res) = memo[pos][prev2][prev1][started] {
                    return res;
                }
            }
            let up = if limit { (s[pos] - b'0') as usize } else { 9 };
            let (mut c, mut w) = (0i64, 0i64);
            for d in 0..=up {
                let nlimit = limit && d == up;
                let (ns, np2, np1, add) = if started == 0 {
                    if d == 0 {
                        (0, 10, 10, 0)
                    } else {
                        (1, 10, d, 0)
                    }
                } else {
                    let add = if prev2 != 10
                        && ((prev1 > prev2 && prev1 > d) || (prev1 < prev2 && prev1 < d))
                    {
                        1
                    } else {
                        0
                    };
                    (1, prev1, d, add)
                };
                let (tc, tw) = dfs(s, pos + 1, np2, np1, ns, nlimit, memo);
                c += tc;
                w += tw + tc * add;
            }
            if !limit {
                memo[pos][prev2][prev1][started] = Some((c, w));
            }
            (c, w)
        }

        fn calc(x: i64) -> i64 {
            if x < 0 {
                return 0;
            }
            let s = x.to_string();
            let mut memo = [[[[None; 2]; 11]; 11]; 20];
            dfs(s.as_bytes(), 0, 10, 10, 0, true, &mut memo).1
        }

        calc(num2) - calc(num1 - 1)
    }
}
