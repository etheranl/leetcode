// @desc see:https://leetcode.com/problems/count-prefix-and-suffix-pairs-ii/description/

use std::collections::HashMap;

#[derive(Default)]
struct TrieNode {
    children: HashMap<(u8, u8), usize>,
    cnt: i64,
}

impl Solution {
    pub fn count_prefix_suffix_pairs(words: Vec<String>) -> i64 {
        let mut nodes = vec![TrieNode::default()];
        let mut ans = 0i64;
        for s in words {
            let b = s.as_bytes();
            let m = b.len();
            let mut cur = 0usize;
            for i in 0..m {
                let key = (b[i], b[m - 1 - i]);
                let nxt = if let Some(&id) = nodes[cur].children.get(&key) {
                    id
                } else {
                    let id = nodes.len();
                    nodes.push(TrieNode::default());
                    nodes[cur].children.insert(key, id);
                    id
                };
                cur = nxt;
                ans += nodes[cur].cnt;
            }
            nodes[cur].cnt += 1;
        }
        ans
    }
}
