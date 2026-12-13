// @desc see:https://leetcode.com/problems/valid-palindrome-iv/description/

impl Solution {
    pub fn make_palindrome(s: String) -> bool {
        let b = s.as_bytes();
        let mut cnt = 0;
        let mut i = 0;
        let mut j = b.len().saturating_sub(1);
        while i < j {
            if b[i] != b[j] {
                cnt += 1;
            }
            i += 1;
            j -= 1;
        }
        cnt <= 2
    }
}
