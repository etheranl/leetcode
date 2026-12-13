// @desc see:https://leetcode.com/problems/phone-number-prefix/description/

impl Solution {
    pub fn phone_prefix(mut numbers: Vec<String>) -> bool {
        numbers.sort();
        !numbers.windows(2).any(|w| w[1].starts_with(&w[0]))
    }
}
