// @desc see:https://leetcode.com/problems/check-if-all-characters-have-equal-number-of-occurrences/description/

impl Solution {
    pub fn are_occurrences_equal(s: String) -> bool {
        let mut counts = [0_u16; 26];

        for c in s.bytes() {
            counts[usize::from(c) - usize::from(b'a')] += 1;
        }

        let mut iter = counts.iter().copied().filter(|&count| count != 0);
        let first = iter.next().unwrap();

        iter.all(|c| c == first)
    }
}
