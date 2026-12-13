// @desc see:https://leetcode.com/problems/apply-substitutions/description/

use std::collections::HashMap;

impl Solution {
    pub fn apply_substitutions(replacements: Vec<Vec<String>>, text: String) -> String {
        let d: HashMap<&str, &str> = replacements
            .iter()
            .map(|e| (e[0].as_str(), e[1].as_str()))
            .collect();

        fn dfs(s: &str, d: &HashMap<&str, &str>) -> String {
            if let Some(i) = s.find('%')
                && let Some(j_rel) = s[i + 1..].find('%')
            {
                let j = i + 1 + j_rel;
                let key = &s[i + 1..j];
                let replacement = d.get(key).map(|&v| dfs(v, d)).unwrap_or_default();
                let mut res = String::with_capacity(s.len());
                res.push_str(&s[..i]);
                res.push_str(&replacement);
                res.push_str(&dfs(&s[j + 1..], d));
                return res;
            }
            s.to_string()
        }

        dfs(&text, &d)
    }
}
