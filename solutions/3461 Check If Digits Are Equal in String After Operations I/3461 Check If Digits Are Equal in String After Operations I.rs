// @desc see:https://leetcode.com/problems/check-if-digits-are-equal-in-string-after-operations-i/description/

impl Solution {
    pub fn has_same_digits(s: String) -> bool {
        let mut t: Vec<u8> = s.bytes().map(|b| b - b'0').collect();
        let n = t.len();
        for k in (2..n).rev() {
            for i in 0..k {
                t[i] = (t[i] + t[i + 1]) % 10;
            }
        }
        t[0] == t[1]
    }
}
