// @desc see:https://leetcode.com/problems/count-beautiful-numbers/description/

use std::collections::HashMap;

impl Solution {
    pub fn beautiful_numbers(l: i32, r: i32) -> i32 {
        fn dfs(
            i: isize,
            m: i64,
            s: i32,
            is_limit: bool,
            is_num: bool,
            high: &[u8],
            memo: &mut HashMap<(isize, i64, i32), i32>,
        ) -> i32 {
            if i < 0 {
                return if s > 0 && m % (s as i64) == 0 { 1 } else { 0 };
            }
            if !is_limit && is_num {
                if let Some(&v) = memo.get(&(i, m, s)) {
                    return v;
                }
            }

            let hi = if is_limit {
                (high[i as usize] - b'0') as i32
            } else {
                9
            };

            let mut res = 0i32;
            let mut d = 0i32;
            if !is_num {
                res += dfs(i - 1, m, s, false, false, high, memo);
                d = 1;
            }
            while d <= hi {
                res += dfs(
                    i - 1,
                    m * (d as i64),
                    s + d,
                    is_limit && d == hi,
                    true,
                    high,
                    memo,
                );
                d += 1;
            }

            if !is_limit && is_num {
                memo.insert((i, m, s), res);
            }
            res
        }

        fn calc(x: i32, memo: &mut HashMap<(isize, i64, i32), i32>) -> i32 {
            let mut high: Vec<u8> = x.to_string().into_bytes();
            high.reverse();
            dfs(high.len() as isize - 1, 1, 0, true, false, &high, memo)
        }

        let mut memo = HashMap::new();
        calc(r, &mut memo) - calc(l - 1, &mut memo)
    }
}
