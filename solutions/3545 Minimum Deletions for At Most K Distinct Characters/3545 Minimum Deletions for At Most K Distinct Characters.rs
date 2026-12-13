// @desc see:https://leetcode.com/problems/minimum-deletions-for-at-most-k-distinct-characters/description/

impl Solution {
    pub fn min_deletion(s: String, k: i32) -> i32 {
        let mut counts = [0_u8; 26];

        for c in s.bytes() {
            counts[usize::from(c) - usize::from(b'a')] += 1;
        }

        counts
            .select_nth_unstable(26 - k.cast_unsigned() as usize)
            .0
            .iter()
            .fold(0, |sum, &count| sum + i32::from(count))
    }
}
