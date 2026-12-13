// @desc see:https://leetcode.com/problems/good-indices-in-a-digit-string/description/

impl Solution {
    pub fn good_indices(s: String) -> Vec<i32> {
        let bytes = s.as_bytes();
        let mut ans = Vec::new();
        for i in 0..bytes.len() {
            let t = i.to_string();
            let k = t.len();
            if &bytes[i + 1 - k..=i] == t.as_bytes() {
                ans.push(i as i32);
            }
        }
        ans
    }
}
