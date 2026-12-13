// @desc see:https://leetcode.com/problems/process-string-with-special-operations-ii/description/

impl Solution {
    pub fn process_str(s: String, mut k: i64) -> char {
        let bytes = s.as_bytes();
        let mut m: i64 = 0;
        for &c in bytes {
            match c {
                b'*' => m = (m - 1).max(0),
                b'#' => m <<= 1,
                b'%' => {}
                _ => m += 1,
            }
        }
        if k >= m {
            return '.';
        }
        for &c in bytes.iter().rev() {
            match c {
                b'*' => m += 1,
                b'#' => {
                    m /= 2;
                    if k >= m {
                        k -= m;
                    }
                }
                b'%' => k = m - 1 - k,
                _ => {
                    m -= 1;
                    if k == m {
                        return c as char;
                    }
                }
            }
        }
        '.'
    }
}
