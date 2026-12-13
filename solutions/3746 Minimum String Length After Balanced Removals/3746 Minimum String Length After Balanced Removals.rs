// @desc see:https://leetcode.com/problems/minimum-string-length-after-balanced-removals/description/

impl Solution {
    pub fn min_length_after_removals(s: String) -> i32 {
        let sum = s.bytes().map(u32::from).sum::<u32>();
        let n = s.len() as u32;
        let b_count = sum - u32::from(b'a') * n;
        let a_count = n - b_count;

        a_count.abs_diff(b_count).cast_signed()
    }
}
