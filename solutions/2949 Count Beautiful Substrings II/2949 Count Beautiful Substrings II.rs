// @desc see:https://leetcode.com/problems/count-beautiful-substrings-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn beautiful_substrings(s: String, k: i32) -> i64 {
        fn p_sqrt(mut n: i64) -> i64 {
            let mut res = 1i64;
            let mut i = 2i64;
            while i * i <= n {
                let i2 = i * i;
                while n % i2 == 0 {
                    res *= i;
                    n /= i2;
                }
                if n % i == 0 {
                    res *= i;
                    n /= i;
                }
                i += 1;
            }
            if n > 1 {
                res *= n;
            }
            res
        }

        let l = p_sqrt(k as i64 * 4);
        let n = s.len() as i64;
        let mut sum = n;
        let mut ans = 0i64;
        let mut counter: HashMap<(i64, i64), i64> = HashMap::new();
        counter.insert((0, sum), 1);
        for (i, b) in s.bytes().enumerate() {
            let bit = i64::from(matches!(b, b'a' | b'e' | b'i' | b'o' | b'u'));
            sum += bit * 2 - 1;
            let key = ((i as i64 + 1) % l, sum);
            if let Some(&c) = counter.get(&key) {
                ans += c;
            }
            *counter.entry(key).or_insert(0) += 1;
        }
        ans
    }
}
