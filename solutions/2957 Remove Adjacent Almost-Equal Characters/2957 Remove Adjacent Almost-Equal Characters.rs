// @desc see:https://leetcode.com/problems/remove-adjacent-almost-equal-characters/description/

impl Solution {
    pub fn remove_almost_equal_characters(word: String) -> i32 {
        let mut prev = 0;
        let mut result = 0;

        for c in word.bytes() {
            prev = if (c + 1).wrapping_sub(prev) < 3 {
                result += 1;

                0
            } else {
                c
            };
        }

        result
    }
}
