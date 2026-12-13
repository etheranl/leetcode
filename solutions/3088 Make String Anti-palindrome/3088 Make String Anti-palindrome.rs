// @desc see:https://leetcode.com/problems/make-string-anti-palindrome/description/

impl Solution {
    pub fn make_anti_palindrome(s: String) -> String {
        let mut cs = s.into_bytes();
        cs.sort_unstable();
        let n = cs.len();
        let m = n / 2;
        if m > 0 && cs[m] == cs[m - 1] {
            let mut i = m;
            while i < n && cs[i] == cs[i - 1] {
                i += 1;
            }
            let mut j = m;
            while j < n && cs[j] == cs[n - j - 1] {
                if i >= n {
                    return "-1".to_string();
                }
                cs.swap(i, j);
                i += 1;
                j += 1;
            }
        }
        String::from_utf8(cs).unwrap()
    }
}
