// @desc see:https://leetcode.com/problems/minimize-the-maximum-value-of-gcd-connected-array/description/

impl Solution {
    pub fn minimum_max_value(n: i32, index: i32, value: i32) -> i64 {
        if value == 1 {
            return -1;
        }

        let v = value as i64;
        let mut p = v;
        let mut x = 2i64;
        while x * x <= v {
            if v % x == 0 {
                p = x;
                break;
            }
            x += 1;
        }

        if v - p - (index as i64 - 1) * 2 <= 0 {
            return -1;
        }
        if index == n - 1 {
            return v;
        }
        v + p + (n as i64 - 2 - index as i64) * 2
    }
}
