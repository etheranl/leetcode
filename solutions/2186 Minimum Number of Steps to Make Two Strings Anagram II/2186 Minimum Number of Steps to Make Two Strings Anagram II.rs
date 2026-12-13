// @desc see:https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram-ii/description/

impl Solution {
    pub fn min_steps(s: String, t: String) -> i32 {
        let mut counts = [0_i32; 26];

        for c in s.into_bytes() {
            counts[usize::from(c) - usize::from(b'a')] += 1;
        }

        for c in t.into_bytes() {
            counts[usize::from(c) - usize::from(b'a')] -= 1;
        }

        let mut result = 0;

        for count in counts {
            result += count.abs();
        }

        result
    }
}
