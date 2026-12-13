// @desc see:https://leetcode.com/problems/thousand-separator/description/

use std::str;

impl Solution {
    pub fn thousand_separator(n: i32) -> String {
        let mut n = n.cast_unsigned();
        let mut buffer;

        if n == 0 {
            "0"
        } else {
            buffer = [0_u8; 14];

            let mut i = 14;

            loop {
                i -= 1;
                buffer[i] = b'0' + (n % 10) as u8;
                n /= 10;

                if n == 0 {
                    break;
                }

                i -= 1;
                buffer[i] = b'0' + (n % 10) as u8;
                n /= 10;

                if n == 0 {
                    break;
                }

                i -= 1;
                buffer[i] = b'0' + (n % 10) as u8;
                n /= 10;

                if n == 0 {
                    break;
                }

                i -= 1;
                buffer[i] = b'.';
            }

            str::from_utf8(&buffer[i..]).unwrap()
        }
        .to_string()
    }
}
