// @desc see:https://leetcode.com/problems/reverse-letters-then-special-characters-in-a-string/description/

use std::mem;

impl Solution {
    pub fn reverse_by_type(s: String) -> String {
        let mut s = s.into_bytes();
        let mut iter = s.iter_mut().filter(|c| c.is_ascii_lowercase());

        while let Some(left) = iter.next() {
            if let Some(right) = iter.next_back() {
                mem::swap(left, right);
            } else {
                break;
            }
        }

        let mut iter = s.iter_mut().filter(|c| !c.is_ascii_lowercase());

        while let Some(left) = iter.next() {
            if let Some(right) = iter.next_back() {
                mem::swap(left, right);
            } else {
                break;
            }
        }

        String::from_utf8(s).unwrap()
    }
}
