// @desc see:https://leetcode.com/problems/add-bold-tag-in-string/description/

impl Solution {
    pub fn add_bold_tag(s: String, dict: Vec<String>) -> String {
        let n = s.len();
        let mut tag: Vec<bool> = vec![false; n];
        for p in dict {
            let mut start = 0;
            let m = p.len();
            while let Some(offset) = s[start..].find(&p) {
                for i in 0..m {
                    tag[start + offset + i] = true;
                }
                start += offset + 1;
            }
        }
        let s: Vec<char> = s.chars().collect();
        let mut res = "".to_string();
        let mut in_tag = false;
        for i in 0..n {
            if in_tag != tag[i] {
                res += if in_tag { "</b>" } else { "<b>" };
                in_tag = !in_tag;
            }
            res.push(s[i]);
        }
        if in_tag {
            res += "</b>";
        }
        res
    }
}
