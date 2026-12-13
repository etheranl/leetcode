// @desc see:https://leetcode.com/problems/convert-a-number-to-hexadecimal/description/

impl Solution {
    pub fn to_hex(num: i32) -> String {
        let num = u32::from_le_bytes(num.to_le_bytes());

        format!("{num:x}")
    }
}
