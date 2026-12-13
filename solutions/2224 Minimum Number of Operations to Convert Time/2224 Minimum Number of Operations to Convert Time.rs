// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-convert-time/description/

impl Solution {
    fn parse_time(s: &str) -> u16 {
        let [h0, h1, _, m0, m1] = s.as_bytes().try_into().ok().unwrap();

        u16::from(h0) * 600 + u16::from(h1) * 60 + u16::from(m0) * 10 + u16::from(m1)
    }

    pub fn convert_time(current: String, correct: String) -> i32 {
        let current = Self::parse_time(&current);
        let correct = Self::parse_time(&correct);
        let mut diff = correct - current;
        let mut result = diff / 60;

        diff %= 60;

        result += diff / 15;
        diff %= 15;

        result += diff / 5;
        diff %= 5;

        result += diff;

        i32::from(result)
    }
}
