// @desc see:https://leetcode.com/problems/adding-spaces-to-a-string/description/

impl Solution {
    pub fn add_spaces(s: String, indices: Vec<i32>) -> String {
        let mut result = String::with_capacity(s.len() + indices.len());
        let mut prev_end = 0;

        for i in indices {
            let i = i.cast_unsigned() as usize;

            result.push_str(&s[prev_end..i]);
            result.push(' ');
            prev_end = i;
        }

        result.push_str(&s[prev_end..s.len()]);

        result
    }
}
