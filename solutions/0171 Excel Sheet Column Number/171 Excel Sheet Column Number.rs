// @desc see:https://leetcode.com/problems/excel-sheet-column-number/description/

impl Solution {
    pub fn title_to_number(s: String) -> i32 {
        let mut result = 0;

        for c in s.bytes() {
            result *= 26;
            result += i32::from(c - (b'A' - 1));
        }

        result
    }
}
