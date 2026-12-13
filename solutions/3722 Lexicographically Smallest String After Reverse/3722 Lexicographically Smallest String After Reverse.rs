// @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-reverse/description/

impl Solution {
    pub fn lex_smallest(s: String) -> String {
        let b = s.as_bytes();
        let n = b.len();
        let mut ans = b.to_vec();
        let mut buf = Vec::with_capacity(n);

        for k in 1..=n {
            buf.clear();
            buf.extend(b[..k].iter().rev().copied());
            buf.extend_from_slice(&b[k..]);
            if buf < ans {
                ans.copy_from_slice(&buf);
            }

            buf.clear();
            buf.extend_from_slice(&b[..n - k]);
            buf.extend(b[n - k..].iter().rev().copied());
            if buf < ans {
                ans.copy_from_slice(&buf);
            }
        }
        String::from_utf8(ans).unwrap()
    }
}
