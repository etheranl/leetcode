// @desc see:https://leetcode.com/problems/minimum-operations-to-make-a-rotated-palindrome-i/description/

impl Solution {
    pub fn min_operations(s: String) -> i32 {
        let s = s.as_bytes();
        let n = s.len();
        let mut ans = i32::MAX;

        for k in 0..n {
            let mut t = k as i32;
            let (mut i, mut j) = (0usize, n - 1);
            while i < j {
                let x = (s[(i + k) % n] - b'a') as i32;
                let y = (s[(j + k) % n] - b'a') as i32;
                let d = (x - y).abs();
                t += d.min(26 - d);
                i += 1;
                j -= 1;
            }
            ans = ans.min(t);
        }

        ans
    }
}
