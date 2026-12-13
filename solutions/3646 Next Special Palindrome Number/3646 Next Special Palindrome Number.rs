// @desc see:https://leetcode.com/problems/next-special-palindrome-number/description/

use std::sync::OnceLock;

impl Solution {
    pub fn special_palindrome(n: i64) -> i64 {
        static PALINDROMES: OnceLock<Vec<i64>> = OnceLock::new();
        let list = PALINDROMES.get_or_init(|| {
            let mut res = Vec::new();
            fn dfs(
                pos: usize,
                half_len: usize,
                half_val: i64,
                odd_digit: Option<usize>,
                counts: &mut [usize; 10],
                digits: &mut [i64; 9],
                res: &mut Vec<i64>,
            ) {
                if pos == half_len {
                    let mut val = half_val;
                    if let Some(od) = odd_digit {
                        val = val * 10 + od as i64;
                    }
                    for i in (0..half_len).rev() {
                        val = val * 10 + digits[i];
                    }
                    res.push(val);
                    return;
                }
                for d in 1..=9 {
                    if counts[d] > 0 {
                        counts[d] -= 1;
                        digits[pos] = d as i64;
                        dfs(
                            pos + 1,
                            half_len,
                            half_val * 10 + d as i64,
                            odd_digit,
                            counts,
                            digits,
                            res,
                        );
                        counts[d] += 1;
                    }
                }
            }

            for mask in 1usize..(1 << 9) {
                let mut odd_digit = None;
                let mut odd_cnt = 0;
                let mut total_len = 0usize;
                for d in 1..=9 {
                    if (mask >> (d - 1)) & 1 == 1 {
                        total_len += d;
                        if d % 2 == 1 {
                            odd_cnt += 1;
                            odd_digit = Some(d);
                        }
                    }
                }
                if odd_cnt > 1 || total_len > 17 {
                    continue;
                }
                let mut counts = [0usize; 10];
                for d in 1..=9 {
                    if (mask >> (d - 1)) & 1 == 1 {
                        counts[d] = d / 2;
                    }
                }
                let mut digits = [0i64; 9];
                dfs(0, total_len / 2, 0, odd_digit, &mut counts, &mut digits, &mut res);
            }
            res.sort_unstable();
            res
        });

        let idx = list.partition_point(|&x| x <= n);
        list[idx]
    }
}
