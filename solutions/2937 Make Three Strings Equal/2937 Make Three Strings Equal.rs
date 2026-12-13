// @desc see:https://leetcode.com/problems/make-three-strings-equal/description/

impl Solution {
    pub fn find_minimum_operations(s1: String, s2: String, s3: String) -> i32 {
        let common_prefix_length = s1
            .bytes()
            .zip(s2.bytes())
            .zip(s3.bytes())
            .take_while(|((x, y), z)| x == y && x == z)
            .count();

        if common_prefix_length == 0 {
            -1
        } else {
            ((s1.len() + s2.len() + s3.len()) - common_prefix_length * 3) as _
        }
    }
}
