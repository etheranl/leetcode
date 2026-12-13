// @desc see:https://leetcode.com/problems/camelcase-matching/description/

impl Solution {
    fn check(query: &str, pattern: &str) -> bool {
        let mut iter = query.bytes();

        for p in pattern.bytes() {
            loop {
                if let Some(c) = iter.next() {
                    if c == p {
                        break;
                    }

                    if c.is_ascii_uppercase() {
                        return false;
                    }
                } else {
                    return false;
                }
            }
        }

        iter.all(|c| c.is_ascii_lowercase())
    }

    pub fn camel_match(queries: Vec<String>, pattern: String) -> Vec<bool> {
        queries.iter().map(|query| Self::check(query, &pattern)).collect()
    }
}
