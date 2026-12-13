// @desc see:https://leetcode.com/problems/check-ascii-palindromic/description/

impl Solution {
    pub fn is_palindromic(s: String) -> bool {
        let s = s.as_bytes();
        let n = s.len();
        let half = n.div_ceil(2);

        s[..half]
            .iter()
            .zip(s[n - half..].iter().rev())
            .all(|(&left, &right)| left.reverse_bits() == right)
    }
}
