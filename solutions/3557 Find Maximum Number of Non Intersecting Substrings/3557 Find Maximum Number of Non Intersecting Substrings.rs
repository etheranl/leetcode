// @desc see:https://leetcode.com/problems/find-maximum-number-of-non-intersecting-substrings/description/

impl Solution {
    pub fn max_substrings(word: String) -> i32 {
        let w = word.as_bytes();
        let mut ans = 0i32;
        let mut seen = 0u32;
        let mut i = 3usize;
        while i < w.len() {
            seen |= 1 << (w[i - 3] - b'a');
            if ((seen >> (w[i] - b'a')) & 1) != 0 {
                ans += 1;
                seen = 0;
                i += 4;
            } else {
                i += 1;
            }
        }
        ans
    }
}
