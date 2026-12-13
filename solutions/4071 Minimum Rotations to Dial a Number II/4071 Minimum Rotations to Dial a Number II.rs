// @desc see:https://leetcode.com/problems/minimum-rotations-to-dial-a-number-ii/description/

impl Solution {
    pub fn min_rotations(n: i32, s: String) -> i32 {
        let n = n as usize;
        let b = s.as_bytes();
        let dist = |x: u8, y: u8| -> i32 {
            let d = (x as i32 - y as i32).abs();
            d.min(10 - d)
        };

        let mut total = 0;
        for i in 1..n {
            total += dist(b[i], b[i - 1]);
        }

        let to_first = dist(b[0], b'0');
        let mut ans = total + dist(b[n - 1], b'0');

        for i in 1..n {
            let edge = dist(b[i - 1], b[i]);
            let to_last = dist(b[i - 1], b[n - 1]);
            ans = ans.min(total - edge + to_first + to_last);
        }

        ans
    }
}
