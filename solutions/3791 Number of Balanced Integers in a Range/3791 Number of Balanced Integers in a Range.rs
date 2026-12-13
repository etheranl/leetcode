// @desc see:https://leetcode.com/problems/number-of-balanced-integers-in-a-range/description/

impl Solution {
    pub fn count_balanced(low: i64, high: i64) -> i64 {
        if high < 11 {
            return 0;
        }
        let low = low.max(11);

        fn dfs(
            pos: usize,
            diff: i32,
            lim: bool,
            digits: &[u8],
            memo: &mut [[i64; 181]; 20],
        ) -> i64 {
            if pos >= digits.len() {
                return i64::from(diff == 0);
            }
            let idx = (diff + 90) as usize;
            if !lim && memo[pos][idx] != -1 {
                return memo[pos][idx];
            }
            let up = if lim { (digits[pos] - b'0') as i32 } else { 9 };
            let mut res = 0;
            for d in 0..=up {
                let next_diff = if pos % 2 == 0 { diff + d } else { diff - d };
                res += dfs(pos + 1, next_diff, lim && d == up, digits, memo);
            }
            if !lim {
                memo[pos][idx] = res;
            }
            res
        }

        fn count_up_to(n: i64) -> i64 {
            let digits = n.to_string().into_bytes();
            let mut memo = [[-1i64; 181]; 20];
            dfs(0, 0, true, &digits, &mut memo)
        }

        count_up_to(high) - count_up_to(low - 1)
    }
}
