// @desc see:https://leetcode.com/problems/filter-characters-by-frequency/description/

impl Solution {
    pub fn filter_characters(s: String, k: i32) -> String {
        let mut cnt = [0i32; 26];
        for b in s.bytes() {
            cnt[(b - b'a') as usize] += 1;
        }
        s.bytes()
            .filter(|&b| cnt[(b - b'a') as usize] < k)
            .map(|b| b as char)
            .collect()
    }
}
