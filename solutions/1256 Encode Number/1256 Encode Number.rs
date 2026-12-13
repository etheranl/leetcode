// @desc see:https://leetcode.com/problems/encode-number/description/

impl Solution {
    pub fn encode(num: i32) -> String {
        format!("{:b}", num + 1)[1..].to_string()
    }
}
