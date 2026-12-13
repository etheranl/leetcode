// @desc see:https://leetcode.com/problems/detect-capital/description/

impl Solution {
    pub fn detect_capital_use(word: String) -> bool {
        let mut iter = word.as_bytes().iter();
        if iter.next().unwrap().is_ascii_uppercase() {
            iter.next().is_none_or(|second| {
                if second.is_ascii_uppercase() {
                    iter.all(u8::is_ascii_uppercase)
                } else {
                    iter.all(u8::is_ascii_lowercase)
                }
            })
        } else {
            iter.all(u8::is_ascii_lowercase)
        }
    }
}
