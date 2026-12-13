// @desc see:https://leetcode.com/problems/find-the-encrypted-string/description/

use std::num::NonZero;

impl Solution {
    pub fn get_encrypted_string(s: String, k: i32) -> String {
        let mut s = s;
        let k = k as usize;

        if let Some(n) = NonZero::new(s.len()).filter(|&n| k % n != 0) {
            let mut bytes = s.into_bytes();

            bytes.rotate_left(k % n);

            s = String::from_utf8(bytes).unwrap();
        }

        s
    }
}
