// @desc see:https://leetcode.com/problems/largest-odd-number-in-string/description/

impl Solution {
    pub fn largest_odd_number(num: String) -> String {
        let mut num = num;
        let length = num.bytes().rposition(|c| c & 1 != 0).map_or(0, |i| i + 1);

        num.truncate(length);

        num
    }
}
