// @desc see:https://leetcode.com/problems/minimum-number-of-keypresses/description/

impl Solution {
    pub fn minimum_keypresses(s: String) -> i32 {
        let mut cnt = [0i32; 26];
        for &b in s.as_bytes() {
            cnt[(b - b'a') as usize] += 1;
        }
        cnt.sort_unstable_by(|a, b| b.cmp(a));
        let mut ans = 0;
        for (i, &c) in cnt.iter().enumerate() {
            ans += (i as i32 / 9 + 1) * c;
        }
        ans
    }
}
