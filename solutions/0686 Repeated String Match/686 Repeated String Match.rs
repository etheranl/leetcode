// @desc see:https://leetcode.com/problems/repeated-string-match/description/

impl Solution {
    pub fn repeated_string_match(a: String, b: String) -> i32 {
        let max_repeats = (a.len() * 2 + b.len() - 2) / a.len();
        let s = a.repeat(max_repeats);

        s.find(b.as_str()).map_or(-1, |i| (i + b.len()).div_ceil(a.len()) as _)
    }
}
