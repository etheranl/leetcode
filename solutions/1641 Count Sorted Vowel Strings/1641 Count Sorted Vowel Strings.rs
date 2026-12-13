// @desc see:https://leetcode.com/problems/count-sorted-vowel-strings/description/

impl Solution {
    pub fn count_vowel_strings(n: i32) -> i32 {
        let n = n.cast_unsigned();

        ((n + 1) * (n + 2) * (n + 3) * (n + 4) / 24) as _
    }
}
