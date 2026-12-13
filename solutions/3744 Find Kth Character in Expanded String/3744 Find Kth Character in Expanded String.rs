// @desc see:https://leetcode.com/problems/find-kth-character-in-expanded-string/description/

impl Solution {
    pub fn kth_character(s: String, mut k: i64) -> char {
        for w in s.split(' ') {
            let len = w.len() as i64;
            let m = (1 + len) * len / 2;
            if k == m {
                return ' ';
            }
            if k > m {
                k -= m + 1;
            } else {
                let mut cur = 0i64;
                for (i, &b) in w.as_bytes().iter().enumerate() {
                    cur += i as i64 + 1;
                    if k < cur {
                        return b as char;
                    }
                }
            }
        }
        ' '
    }
}
