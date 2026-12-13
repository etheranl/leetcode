// @desc see:https://leetcode.com/problems/number-of-substrings-with-fixed-ratio/description/

use std::collections::HashMap;

impl Solution {
    pub fn fixed_ratio(s: String, num1: i32, num2: i32) -> i64 {
        let mut n0 = 0i64;
        let mut n1 = 0i64;
        let num1 = num1 as i64;
        let num2 = num2 as i64;
        let mut ans = 0i64;
        let mut cnt: HashMap<i64, i64> = HashMap::new();
        cnt.insert(0, 1);
        for c in s.bytes() {
            if c == b'0' {
                n0 += 1;
            } else {
                n1 += 1;
            }
            let x = n1 * num1 - n0 * num2;
            let e = cnt.entry(x).or_insert(0);
            ans += *e;
            *e += 1;
        }
        ans
    }
}
