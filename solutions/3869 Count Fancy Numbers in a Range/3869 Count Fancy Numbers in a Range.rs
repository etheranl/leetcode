// @desc see:https://leetcode.com/problems/count-fancy-numbers-in-a-range/description/

impl Solution {
    pub fn count_fancy(l: i64, r: i64) -> i64 {
        fn check(s: usize) -> bool {
            if s < 100 {
                return s % 11 != 0;
            }
            let mid = (s / 10) % 10;
            let last = s % 10;
            mid > 1 && mid < last
        }

        fn dfs(
            pos: usize,
            s: usize,
            prev: usize,
            st: usize,
            lim: bool,
            digits: &[u8],
            memo: &mut Vec<Vec<[[i64; 4]; 10]>>,
        ) -> i64 {
            if pos >= digits.len() {
                return i64::from(st != 3 || check(s));
            }
            if !lim && memo[pos][s][prev][st] != -1 {
                return memo[pos][s][prev][st];
            }
            let up = if lim { (digits[pos] - b'0') as usize } else { 9 };
            let mut res = 0i64;
            for d in 0..=up {
                let nxt_st = match st {
                    0 => {
                        if prev == 0 {
                            0
                        } else if d > prev {
                            1
                        } else if d < prev {
                            2
                        } else {
                            3
                        }
                    }
                    1 => if d > prev { 1 } else { 3 },
                    2 => if d < prev { 2 } else { 3 },
                    _ => 3,
                };
                res += dfs(pos + 1, s + d, d, nxt_st, lim && d == up, digits, memo);
            }
            if !lim {
                memo[pos][s][prev][st] = res;
            }
            res
        }

        fn calc(x: i64) -> i64 {
            let s = x.to_string();
            let digits = s.as_bytes();
            let n = digits.len();
            let mut memo = vec![vec![[[-1i64; 4]; 10]; 9 * n + 1]; n];
            dfs(0, 0, 0, 0, true, digits, &mut memo)
        }

        calc(r) - calc(l - 1)
    }
}
