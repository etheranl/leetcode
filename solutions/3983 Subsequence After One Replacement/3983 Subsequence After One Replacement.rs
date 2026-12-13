// @desc see:https://leetcode.com/problems/subsequence-after-one-replacement/description/

impl Solution {
    pub fn can_make_subsequence(s: String, t: String) -> bool {
        let s = s.as_bytes();
        let t = t.as_bytes();
        let (m, n) = (s.len(), t.len());
        let (mut i0, mut i1, mut j) = (0usize, 0usize, 0usize);

        while i1 < m && j < n {
            if s[i1] == t[j] {
                i1 += 1;
            }
            if i1 < i0 + 1 {
                i1 = i0 + 1;
            }
            if s[i0] == t[j] {
                i0 += 1;
            }
            j += 1;
        }

        i1 == m
    }
}
