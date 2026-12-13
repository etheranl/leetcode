// @desc see:https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram/description/

impl Solution {
    fn count_letters(s: String) -> [u16; 26] {
        let mut result = [0; 26];

        for c in s.into_bytes() {
            result[usize::from(c) - usize::from(b'a')] += 1;
        }

        result
    }

    pub fn min_steps(s: String, t: String) -> i32 {
        let s_counts = Self::count_letters(s);
        let t_counts = Self::count_letters(t);
        let mut result = 0;

        for (&left, &right) in s_counts.iter().zip(&t_counts) {
            result += right.saturating_sub(left);
        }

        i32::from(result)
    }
}
