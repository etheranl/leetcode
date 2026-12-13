// @desc see:https://leetcode.com/problems/maximum-xor-of-two-non-overlapping-subtrees/description/

impl Solution {
    pub fn max_xor(n: i32, edges: Vec<Vec<i32>>, values: Vec<i32>) -> i64 {
        let n = n as usize;
        let mut g = vec![Vec::new(); n];
        for e in &edges {
            let a = e[0] as usize;
            let b = e[1] as usize;
            g[a].push(b);
            g[b].push(a);
        }

        let mut s = vec![0i64; n];
        fn dfs1(i: usize, fa: usize, g: &[Vec<usize>], values: &[i32], s: &mut [i64]) -> i64 {
            let mut t = values[i] as i64;
            for &j in &g[i] {
                if j != fa {
                    t += dfs1(j, i, g, values, s);
                }
            }
            s[i] = t;
            t
        }
        dfs1(0, usize::MAX, &g, &values, &mut s);

        struct Trie {
            nodes: Vec<[usize; 2]>,
        }
        impl Trie {
            fn new() -> Self {
                Self {
                    nodes: vec![[usize::MAX; 2]],
                }
            }
            fn insert(&mut self, x: i64) {
                let mut cur = 0usize;
                for i in (0..=47).rev() {
                    let v = ((x >> i) & 1) as usize;
                    if self.nodes[cur][v] == usize::MAX {
                        let next = self.nodes.len();
                        self.nodes.push([usize::MAX; 2]);
                        self.nodes[cur][v] = next;
                    }
                    cur = self.nodes[cur][v];
                }
            }
            fn search(&self, x: i64) -> i64 {
                if self.nodes.len() == 1 {
                    return 0;
                }
                let mut cur = 0usize;
                let mut res = 0i64;
                for i in (0..=47).rev() {
                    let v = ((x >> i) & 1) as usize;
                    if self.nodes[cur][v ^ 1] != usize::MAX {
                        res = (res << 1) | 1;
                        cur = self.nodes[cur][v ^ 1];
                    } else if self.nodes[cur][v] != usize::MAX {
                        res <<= 1;
                        cur = self.nodes[cur][v];
                    } else {
                        return res;
                    }
                }
                res
            }
        }

        let mut ans = 0i64;
        let mut tree = Trie::new();
        fn dfs2(
            i: usize,
            fa: usize,
            g: &[Vec<usize>],
            s: &[i64],
            tree: &mut Trie,
            ans: &mut i64,
        ) {
            *ans = (*ans).max(tree.search(s[i]));
            for &j in &g[i] {
                if j != fa {
                    dfs2(j, i, g, s, tree, ans);
                }
            }
            tree.insert(s[i]);
        }
        dfs2(0, usize::MAX, &g, &s, &mut tree, &mut ans);
        ans
    }
}
