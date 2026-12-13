// @desc see:https://leetcode.com/problems/minimum-number-of-valid-strings-to-form-target-i/description/

impl Solution {
    pub fn min_valid_strings(words: Vec<String>, target: String) -> i32 {
        #[derive(Default)]
        struct TrieNode {
            children: [usize; 26],
        }

        let mut trie = vec![TrieNode::default()];
        for w in words {
            let mut node = 0;
            for &b in w.as_bytes() {
                let idx = (b - b'a') as usize;
                if trie[node].children[idx] == 0 {
                    trie[node].children[idx] = trie.len();
                    trie.push(TrieNode::default());
                }
                node = trie[node].children[idx];
            }
        }

        let target = target.as_bytes();
        let n = target.len();
        const INF: i32 = 1 << 30;
        let mut f = vec![INF; n + 1];
        f[n] = 0;

        for i in (0..n).rev() {
            let mut node = 0;
            for j in i..n {
                let idx = (target[j] - b'a') as usize;
                let nxt = trie[node].children[idx];
                if nxt == 0 {
                    break;
                }
                node = nxt;
                f[i] = f[i].min(1 + f[j + 1]);
            }
        }

        if f[0] < INF { f[0] } else { -1 }
    }
}
