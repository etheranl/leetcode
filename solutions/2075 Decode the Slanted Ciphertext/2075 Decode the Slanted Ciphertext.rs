// @desc see:https://leetcode.com/problems/decode-the-slanted-ciphertext/description/

impl Solution {
    pub fn decode_ciphertext(encoded_text: String, rows: i32) -> String {
        let rows = rows.cast_unsigned() as usize;
        let columns = encoded_text.len() / rows;
        let mut result = Vec::with_capacity(encoded_text.len());
        let mut iter = encoded_text.bytes();

        for _ in 0..columns {
            result.extend(iter.clone().step_by(columns + 1));
            iter.next();
        }

        result.truncate(result.iter().rposition(|&c| c != b' ').map_or(0, |i| i + 1));

        String::from_utf8(result).unwrap()
    }
}
