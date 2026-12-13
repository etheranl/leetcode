// @desc see:https://leetcode.com/problems/construct-string-with-minimum-cost-easy/description/

impl Solution {
    pub fn minimum_cost(target: String, words: Vec<String>, costs: Vec<i32>) -> i32 {
        const INF: i32 = 1 << 29;
        struct Node {
            children: [usize; 26],
            cost: i32,
        }
        impl Node {
            fn new() -> Self {
                Self {
                    children: [usize::MAX; 26],
                    cost: INF,
                }
            }
        }

        let mut trie = vec![Node::new()];
        for (word, cost) in words.into_iter().zip(costs) {
            let mut cur = 0;
            for b in word.bytes() {
                let idx = (b - b'a') as usize;
                if trie[cur].children[idx] == usize::MAX {
                    let next = trie.len();
                    trie[cur].children[idx] = next;
                    trie.push(Node::new());
                }
                cur = trie[cur].children[idx];
            }
            trie[cur].cost = trie[cur].cost.min(cost);
        }

        let t = target.as_bytes();
        let n = t.len();
        let mut f = vec![INF; n + 1];
        f[n] = 0;
        for i in (0..n).rev() {
            let mut cur = 0;
            for j in i..n {
                let idx = (t[j] - b'a') as usize;
                let next = trie[cur].children[idx];
                if next == usize::MAX {
                    break;
                }
                cur = next;
                if trie[cur].cost < INF && f[j + 1] < INF {
                    f[i] = f[i].min(trie[cur].cost + f[j + 1]);
                }
            }
        }
        if f[0] < INF { f[0] } else { -1 }
    }
}
