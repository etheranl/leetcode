// @desc see:https://leetcode.com/problems/count-prefix-and-suffix-pairs-i/description/

impl Solution {
    pub fn count_prefix_suffix_pairs(words: Vec<String>) -> i32 {
        let mut ans = 0;
        for i in 0..words.len() {
            let s = &words[i];
            for t in &words[i + 1..] {
                if t.starts_with(s.as_str()) && t.ends_with(s.as_str()) {
                    ans += 1;
                }
            }
        }
        ans
    }
}
