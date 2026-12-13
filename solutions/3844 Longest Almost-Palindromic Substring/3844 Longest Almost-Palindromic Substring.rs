// @desc see:https://leetcode.com/problems/longest-almost-palindromic-substring/description/

impl Solution {
    pub fn almost_palindromic(s: String) -> i32 {
        let b = s.as_bytes();
        let n = b.len() as isize;

        let expand = |mut l: isize, mut r: isize| -> isize {
            while l >= 0 && r < n && b[l as usize] == b[r as usize] {
                l -= 1;
                r += 1;
            }
            let (mut l1, mut r1) = (l - 1, r);
            while l1 >= 0 && r1 < n && b[l1 as usize] == b[r1 as usize] {
                l1 -= 1;
                r1 += 1;
            }
            let (mut l2, mut r2) = (l, r + 1);
            while l2 >= 0 && r2 < n && b[l2 as usize] == b[r2 as usize] {
                l2 -= 1;
                r2 += 1;
            }
            n.min((r1 - l1 - 1).max(r2 - l2 - 1))
        };

        let mut ans = 0;
        for i in 0..n {
            ans = ans.max(expand(i, i)).max(expand(i, i + 1));
        }
        ans as i32
    }
}
