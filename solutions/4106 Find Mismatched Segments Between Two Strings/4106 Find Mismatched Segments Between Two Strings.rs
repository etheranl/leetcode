// @desc see:https://leetcode.com/problems/find-mismatched-segments-between-two-strings/description/

impl Solution {
    pub fn find_mismatched_segments(s1: String, s2: String) -> Vec<Vec<String>> {
        let mut result = Vec::new();
        let mut start = 0;
        let mut i = 0;

        s1.bytes().zip(s2.bytes()).for_each(|(x, y)| {
            if x == y {
                if start < i {
                    result.push(vec![s1[start..i].to_string(), s2[start..i].to_string()]);
                }

                i += 1;
                start = i;
            } else {
                i += 1;
            }
        });

        if start < i {
            result.push(vec![s1[start..i].to_string(), s2[start..i].to_string()]);
        }

        result
    }
}
