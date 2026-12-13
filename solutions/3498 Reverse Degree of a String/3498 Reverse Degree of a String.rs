// @desc see:https://leetcode.com/problems/reverse-degree-of-a-string/description/

impl Solution {
    pub fn reverse_degree(s: String) -> i32 {
        (1..).zip(s.bytes()).map(|(i, c)| i * i32::from(b'z' + 1 - c)).sum()
    }
}
