// @desc see:https://leetcode.com/problems/string-transforms-into-another-string/description/

impl Solution {
    pub fn can_convert(str1: String, str2: String) -> bool {
        if str1 == str2 {
            return true;
        }
        let mut seen = [false; 26];
        let mut distinct = 0;
        for b in str2.bytes() {
            let idx = (b - b'a') as usize;
            if !seen[idx] {
                seen[idx] = true;
                distinct += 1;
                if distinct == 26 {
                    return false;
                }
            }
        }
        let mut map = [None; 26];
        for (a, b) in str1.bytes().zip(str2.bytes()) {
            let idx = (a - b'a') as usize;
            match map[idx] {
                None => map[idx] = Some(b),
                Some(prev) if prev != b => return false,
                _ => {}
            }
        }
        true
    }
}
