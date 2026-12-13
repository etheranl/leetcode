// @desc see:https://leetcode.com/problems/complete-prime-number/description/

impl Solution {
    pub fn complete_prime(num: i32) -> bool {
        fn is_prime(x: i64) -> bool {
            if x < 2 {
                return false;
            }
            let mut i = 2i64;
            while i <= x / i {
                if x % i == 0 {
                    return false;
                }
                i += 1;
            }
            true
        }

        let s = num.to_string();
        let bytes = s.as_bytes();
        let mut x = 0i64;
        for &b in bytes {
            x = x * 10 + (b - b'0') as i64;
            if !is_prime(x) {
                return false;
            }
        }

        x = 0;
        let mut p = 1i64;
        for &b in bytes.iter().rev() {
            x += p * (b - b'0') as i64;
            p *= 10;
            if !is_prime(x) {
                return false;
            }
        }
        true
    }
}
