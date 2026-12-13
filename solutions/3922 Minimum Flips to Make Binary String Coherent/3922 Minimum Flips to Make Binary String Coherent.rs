// @desc see:https://leetcode.com/problems/minimum-flips-to-make-binary-string-coherent/description/

impl Solution {
    pub fn min_flips(s: String) -> i32 {
        let bytes = s.as_bytes();
        let n = bytes.len();
        if n == 0 {
            return 0;
        }
        let cnt0 = bytes.iter().filter(|&&b| b == b'0').count() as i32;
        let cnt1 = n as i32 - cnt0;
        let ends = i32::from(bytes[0] == b'1') + i32::from(bytes[n - 1] == b'1');
        cnt0.min((cnt1 - 1).max(0)).min((cnt1 - ends).max(0))
    }
}
