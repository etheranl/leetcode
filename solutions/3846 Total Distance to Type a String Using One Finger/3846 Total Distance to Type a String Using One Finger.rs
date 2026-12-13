// @desc see:https://leetcode.com/problems/total-distance-to-type-a-string-using-one-finger/description/

impl Solution {
    pub fn total_distance(s: String) -> i32 {
        let mut pos = [(0i32, 0i32); 26];
        for (r, row) in ["qwertyuiop", "asdfghjkl", "zxcvbnm"].iter().enumerate() {
            for (c, b) in row.bytes().enumerate() {
                pos[(b - b'a') as usize] = (r as i32, c as i32);
            }
        }
        let mut pre = pos[0];
        let mut ans = 0;
        for b in s.bytes() {
            let cur = pos[(b - b'a') as usize];
            ans += (pre.0 - cur.0).abs() + (pre.1 - cur.1).abs();
            pre = cur;
        }
        ans
    }
}
