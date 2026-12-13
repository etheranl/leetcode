// @desc see:https://leetcode.com/problems/minimum-number-of-chairs-in-a-waiting-room/description/

impl Solution {
    pub fn minimum_chairs(s: String) -> i32 {
        let mut total = 0;
        let mut empty = 0;

        for c in s.bytes() {
            if c == b'E' {
                if empty == 0 {
                    total += 1;
                } else {
                    empty -= 1;
                }
            } else {
                empty += 1;
            }
        }

        total
    }
}
