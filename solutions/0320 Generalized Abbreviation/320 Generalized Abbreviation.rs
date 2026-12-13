// @desc see:https://leetcode.com/problems/generalized-abbreviation/description/

impl Solution {
    pub fn generate_abbreviations(word: String) -> Vec<String> {
        let n = word.len();
        let word: Vec<char> = word.chars().collect();
        let mut cur: String = "".to_string();
        let mut res = vec![];
        Self::dfs(0, 0, &mut cur, &mut res, &word, n);
        res
    }

    fn dfs(
        start: usize,
        count: usize,
        cur: &mut String,
        all: &mut Vec<String>,
        word: &[char],
        n: usize,
    ) {
        let len = cur.len();
        if start == n {
            if count > 0 {
                *cur += &count.to_string();
            }
            all.push((*cur).to_string());
        } else {
            Self::dfs(start + 1, count + 1, cur, all, word, n);
            if count > 0 {
                *cur += &count.to_string();
            }
            cur.push(word[start]);
            Self::dfs(start + 1, 0, cur, all, word, n);
        }
        cur.truncate(len);
    }
}
