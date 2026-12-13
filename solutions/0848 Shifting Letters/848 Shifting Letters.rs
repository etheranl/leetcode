// @desc see:https://leetcode.com/problems/shifting-letters/description/

impl Solution {
    pub fn shifting_letters(s: String, shifts: Vec<i32>) -> String {
        let mut s = s.into_bytes();
        let mut shift = 0;

        for (c, &extra_shift) in s.iter_mut().zip(&shifts).rev() {
            shift = ((u32::from(shift) + extra_shift.cast_unsigned()) % 26) as u8;

            *c += shift;

            if *c > b'z' {
                *c -= 26;
            }
        }

        String::from_utf8(s).unwrap()
    }
}
