// @desc see:https://leetcode.com/problems/total-appeal-of-a-string/description/

use std::mem;

impl Solution {
    pub fn appeal_sum(s: String) -> i64 {
        let mut prev_indices = [0_u32; 26];
        let mut i = 0;
        let mut result = 0_u64;
        let mut appeal = 0;

        for c in s.into_bytes() {
            i += 1;
            appeal += i - mem::replace(&mut prev_indices[usize::from(c) - usize::from(b'a')], i);
            result += u64::from(appeal);
        }

        result as _
    }
}
