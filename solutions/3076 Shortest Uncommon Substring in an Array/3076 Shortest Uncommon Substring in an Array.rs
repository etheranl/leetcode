// @desc see:https://leetcode.com/problems/shortest-uncommon-substring-in-an-array/description/

impl Solution {
    pub fn shortest_substrings(arr: Vec<String>) -> Vec<String> {
        let mut ans = vec![String::new(); arr.len()];
        for (i, s) in arr.iter().enumerate() {
            let m = s.len();
            for len in 1..=m {
                if !ans[i].is_empty() {
                    break;
                }
                for l in 0..=m - len {
                    let sub = &s[l..l + len];
                    if ans[i].is_empty() || ans[i].as_str() > sub {
                        let ok = arr
                            .iter()
                            .enumerate()
                            .all(|(k, t)| k == i || !t.contains(sub));
                        if ok {
                            ans[i] = sub.to_string();
                        }
                    }
                }
            }
        }
        ans
    }
}
