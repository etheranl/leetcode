// @desc see:https://leetcode.com/problems/k-th-digit-in-infinite-string/description/

impl Solution {
    pub fn kth_digit(k: i64) -> i32 {
        if k <= 9 {
            return k as i32;
        }

        let mut k = k - 9;
        let mut d: i64 = 2;
        let mut start: i64 = 1;
        let mut cnt: i64 = 9;
        let mut size: i64;

        loop {
            size = 10 * d;
            if (k as i128) <= (cnt as i128) * (size as i128) {
                break;
            }
            k -= cnt * size;
            d += 1;
            start *= 10;
            cnt *= 10;
        }

        let b = start + (k - 1) / size;
        let pos = (k - 1) % size;
        let i = pos / d;

        let num = if b % 2 == 0 {
            10 * b + i
        } else {
            10 * b + 9 - i
        };

        let s = num.to_string();
        (s.as_bytes()[(pos % d) as usize] - b'0') as i32
    }
}
