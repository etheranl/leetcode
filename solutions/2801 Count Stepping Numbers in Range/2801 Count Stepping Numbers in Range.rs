// @desc see:https://leetcode.com/problems/count-stepping-numbers-in-range/description/

impl Solution {
    pub fn count_stepping_numbers(low: String, high: String) -> i32 {
        const MOD: i64 = 1_000_000_007;

        fn count_le(num: &[u8]) -> i64 {
            fn dfs(
                pos: usize,
                pre: i32,
                lead: bool,
                limit: bool,
                num: &[u8],
                memo: &mut [[i64; 10]],
            ) -> i64 {
                if pos >= num.len() {
                    return if lead { 0 } else { 1 };
                }
                if !lead && !limit && memo[pos][pre as usize] != -1 {
                    return memo[pos][pre as usize];
                }
                let up = if limit { (num[pos] - b'0') as i32 } else { 9 };
                let mut ans = 0i64;
                for i in 0..=up {
                    if i == 0 && lead {
                        ans = (ans + dfs(pos + 1, pre, true, limit && i == up, num, memo)) % MOD;
                    } else if pre == -1 || (pre - i).abs() == 1 {
                        ans = (ans + dfs(pos + 1, i, false, limit && i == up, num, memo)) % MOD;
                    }
                }
                if !lead && !limit {
                    memo[pos][pre as usize] = ans;
                }
                ans
            }

            let mut memo = vec![[-1i64; 10]; num.len()];
            dfs(0, -1, true, true, num, &mut memo)
        }

        let a = count_le(high.as_bytes());
        let mut t = low.into_bytes();
        for b in t.iter_mut().rev() {
            if *b != b'0' {
                *b -= 1;
                break;
            }
            *b = b'9';
        }
        let b = count_le(&t);
        ((a - b + MOD) % MOD) as i32
    }
}
