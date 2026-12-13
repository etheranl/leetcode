// @desc see:https://leetcode.com/problems/minimum-operations-to-transform-binary-string/description/

impl Solution {
    pub fn min_operations(s1: String, s2: String) -> i32 {
        let s1 = s1.as_bytes();
        let s2 = s2.as_bytes();
        let n = s1.len();
        if n == 1 && s1[0] == b'1' && s2[0] == b'0' {
            return -1;
        }
        let mut result = 0;
        let mut changed = false;
        for i in 0..n {
            let curr = if changed { b'0' } else { s1[i] };
            changed = false;
            if curr == s2[i] {
                continue;
            }
            if curr == b'0' {
                result += 1;
            } else if i + 1 < n {
                result += if s1[i + 1] == b'1' { 1 } else { 2 };
                changed = true;
            } else {
                result += 2;
            }
        }
        result
    }
}
