// @desc see:https://leetcode.com/problems/time-needed-to-rearrange-a-binary-string/description/

impl Solution {
    pub fn seconds_to_remove_occurrences(s: String) -> i32 {
        let mut zeroes = 0;
        let mut cost = 0_u16;

        s.bytes().skip_while(|&c| c == b'1').for_each(|c| {
            if c == b'0' {
                zeroes += 1;
            } else {
                cost = zeroes.max(cost + 1);
            }
        });

        i32::from(cost)
    }
}
