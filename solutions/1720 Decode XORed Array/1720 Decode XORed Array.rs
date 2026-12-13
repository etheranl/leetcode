// @desc see:https://leetcode.com/problems/decode-xored-array/description/

impl Solution {
    pub fn decode(encoded: Vec<i32>, first: i32) -> Vec<i32> {
        let mut result = Vec::with_capacity(encoded.len() + 1);
        let mut prev = first;
        let mut iter = encoded.into_iter();

        loop {
            result.push(prev);

            if let Some(value) = iter.next() {
                prev ^= value;
            } else {
                break;
            }
        }

        result
    }
}
