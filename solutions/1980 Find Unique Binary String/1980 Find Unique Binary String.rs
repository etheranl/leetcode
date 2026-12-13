// @desc see:https://leetcode.com/problems/find-unique-binary-string/description/

impl Solution {
    pub fn find_different_binary_string(nums: Vec<String>) -> String {
        String::from_utf8(
            nums.into_iter()
                .enumerate()
                .map(|(i, s)| b'0' + b'1' - s.as_bytes()[i])
                .collect(),
        )
        .unwrap()
    }
}
