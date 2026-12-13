// @desc see:https://leetcode.com/problems/count-valid-substrings-ii/description/

impl Solution {
    pub fn count_valid_substrings(s: String) -> i64 {
        let mut a = 0;
        let mut ab = 0;
        let mut abc = 0;
        let mut result = 0;

        (1..).zip(s.bytes()).for_each(|(i, c)| {
            match c {
                b'a' => a = i,
                b'b' => ab = a,
                _ => abc = ab,
            }

            result += i - abc;
        });

        result
    }
}
