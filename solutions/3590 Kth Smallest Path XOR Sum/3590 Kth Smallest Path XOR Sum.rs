// @desc see:https://leetcode.com/problems/kth-smallest-path-xor-sum/description/

impl Solution {
    pub fn kth_smallest(par: Vec<i32>, vals: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        #[derive(Clone, Copy, Default)]
        struct Node {
            cnt: i32,
            ch: [usize; 2],
        }

        struct Trie {
            nodes: Vec<Node>,
        }

        impl Trie {
            fn new() -> Self {
                Self {
                    nodes: vec![Node::default()],
                }
            }

            fn new_node(&mut self) -> usize {
                let id = self.nodes.len();
                self.nodes.push(Node::default());
                id
            }

            fn exists(&self, mut node: usize, val: i32) -> bool {
                for bit in (0..=17).rev() {
                    if node == 0 || self.nodes[node].cnt == 0 {
                        return false;
                    }
                    let b = ((val >> bit) & 1) as usize;
                    node = self.nodes[node].ch[b];
                }
                node != 0 && self.nodes[node].cnt > 0
            }

            fn insert_unique(&mut self, mut node: usize, val: i32) {
                if self.exists(node, val) {
                    return;
                }
                self.nodes[node].cnt += 1;
                for bit in (0..=17).rev() {
                    let b = ((val >> bit) & 1) as usize;
                    if self.nodes[node].ch[b] == 0 {
                        let nxt = self.new_node();
                        self.nodes[node].ch[b] = nxt;
                    }
                    node = self.nodes[node].ch[b];
                    self.nodes[node].cnt += 1;
                }
            }

            fn collect(&self, node: usize, prefix: i32, bit: i32, out: &mut Vec<i32>) {
                if node == 0 || self.nodes[node].cnt == 0 {
                    return;
                }
                if bit < 0 {
                    out.push(prefix);
                    return;
                }
                let c0 = self.nodes[node].ch[0];
                if c0 != 0 {
                    self.collect(c0, prefix, bit - 1, out);
                }
                let c1 = self.nodes[node].ch[1];
                if c1 != 0 {
                    self.collect(c1, prefix | (1 << bit), bit - 1, out);
                }
            }

            fn find_kth(&self, mut node: usize, mut k: i32) -> i32 {
                if node == 0 || k > self.nodes[node].cnt {
                    return -1;
                }
                let mut res = 0;
                for bit in (0..=17).rev() {
                    let left = self.nodes[node].ch[0];
                    let left_cnt = if left != 0 { self.nodes[left].cnt } else { 0 };
                    if k <= left_cnt {
                        node = left;
                    } else {
                        k -= left_cnt;
                        res |= 1 << bit;
                        node = self.nodes[node].ch[1];
                    }
                }
                res
            }
        }

        let n = par.len();
        let mut tree = vec![Vec::new(); n];
        for i in 1..n {
            tree[par[i] as usize].push(i);
        }

        let mut path_xor = vals;
        let mut order = Vec::with_capacity(n);
        let mut stk = vec![0usize];
        while let Some(u) = stk.pop() {
            order.push(u);
            for &c in &tree[u] {
                path_xor[c] ^= path_xor[u];
                stk.push(c);
            }
        }

        let mut node_queries = vec![Vec::new(); n];
        for (i, q) in queries.iter().enumerate() {
            node_queries[q[0] as usize].push((q[1], i));
        }

        let mut trie = Trie::new();
        let mut roots = vec![0usize; n];
        let mut result = vec![0i32; queries.len()];
        let mut buf = Vec::new();

        for &u in order.iter().rev() {
            let mut r = trie.new_node();
            trie.insert_unique(r, path_xor[u]);
            for &c in &tree[u] {
                let mut rc = roots[c];
                if trie.nodes[r].cnt < trie.nodes[rc].cnt {
                    std::mem::swap(&mut r, &mut rc);
                }
                buf.clear();
                trie.collect(rc, 0, 17, &mut buf);
                for &v in &buf {
                    trie.insert_unique(r, v);
                }
            }
            roots[u] = r;
            for &(k, qi) in &node_queries[u] {
                result[qi] = trie.find_kth(r, k);
            }
        }

        result
    }
}
