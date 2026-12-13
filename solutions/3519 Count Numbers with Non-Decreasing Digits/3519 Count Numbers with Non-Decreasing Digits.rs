// @desc see:https://leetcode.com/problems/count-numbers-with-non-decreasing-digits/description/

impl Solution {
    pub fn count_numbers(l: String, r: String, b: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;

        fn dec_sub_one(s: &str) -> String {
            if s == "0" {
                return "0".to_string();
            }
            let mut bytes = s.as_bytes().to_vec();
            for i in (0..bytes.len()).rev() {
                if bytes[i] > b'0' {
                    bytes[i] -= 1;
                    break;
                } else {
                    bytes[i] = b'9';
                }
            }
            let first = bytes.iter().position(|&c| c != b'0');
            match first {
                Some(idx) => String::from_utf8(bytes[idx..].to_vec()).unwrap(),
                None => "0".to_string(),
            }
        }

        fn to_base(s: &str, b: u32) -> Vec<usize> {
            let mut dec: Vec<u32> = s.bytes().map(|c| (c - b'0') as u32).collect();
            if dec == [0] {
                return vec![0];
            }
            let mut res = Vec::new();
            while !dec.is_empty() {
                let mut next = Vec::with_capacity(dec.len());
                let mut rem = 0u32;
                for d in dec {
                    let cur = rem * 10 + d;
                    let q = cur / b;
                    rem = cur % b;
                    if !next.is_empty() || q > 0 {
                        next.push(q);
                    }
                }
                res.push(rem as usize);
                dec = next;
            }
            res.reverse();
            res
        }

        fn dfs(
            pos: usize,
            prev: usize,
            tight: bool,
            digits: &[usize],
            b: usize,
            memo: &mut [Vec<i64>],
        ) -> i64 {
            if pos == digits.len() {
                return 1;
            }
            if !tight && memo[pos][prev] != -1 {
                return memo[pos][prev];
            }
            let hi = if tight { digits[pos] } else { b - 1 };
            let mut ans = 0i64;
            for d in prev..=hi {
                ans = (ans + dfs(pos + 1, d, tight && d == hi, digits, b, memo)) % MOD;
            }
            if !tight {
                memo[pos][prev] = ans;
            }
            ans
        }

        fn count_up_to(s: &str, b: usize) -> i64 {
            let digits = to_base(s, b as u32);
            let mut memo = vec![vec![-1i64; b]; digits.len()];
            dfs(0, 0, true, &digits, b, &mut memo)
        }

        let bu = b as usize;
        let hi = count_up_to(&r, bu);
        if l == "0" {
            return hi as i32;
        }
        let l_prev = dec_sub_one(&l);
        let lo = count_up_to(&l_prev, bu);
        (hi - lo).rem_euclid(MOD) as i32
    }
}
