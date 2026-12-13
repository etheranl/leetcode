// @desc see:https://leetcode.com/problems/convert-number-words-to-digits/description/

impl Solution {
    pub fn convert_number(s: String) -> String {
        const WORDS: [&[u8]; 10] = [
            b"zero", b"one", b"two", b"three", b"four", b"five", b"six", b"seven", b"eight", b"nine",
        ];
        let bytes = s.as_bytes();
        let n = bytes.len();
        let mut ans = String::new();
        let mut i = 0;
        while i < n {
            let mut matched = false;
            for (j, &t) in WORDS.iter().enumerate() {
                if bytes[i..].starts_with(t) {
                    ans.push((b'0' + j as u8) as char);
                    i += t.len();
                    matched = true;
                    break;
                }
            }
            if !matched {
                i += 1;
            }
        }
        ans
    }
}
