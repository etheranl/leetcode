// @desc see:https://leetcode.com/problems/minimum-cost-walk-in-weighted-graph/description/

struct UnionFind {
    p: Vec<usize>,
    size: Vec<usize>,
}

impl UnionFind {
    fn new(n: usize) -> Self {
        Self {
            p: (0..n).collect(),
            size: vec![1; n],
        }
    }

    fn find(&mut self, mut x: usize) -> usize {
        while self.p[x] != x {
            self.p[x] = self.p[self.p[x]];
            x = self.p[x];
        }
        x
    }

    fn union(&mut self, a: usize, b: usize) {
        let mut pa = self.find(a);
        let mut pb = self.find(b);
        if pa == pb {
            return;
        }
        if self.size[pa] < self.size[pb] {
            std::mem::swap(&mut pa, &mut pb);
        }
        self.p[pb] = pa;
        self.size[pa] += self.size[pb];
    }
}

impl Solution {
    pub fn minimum_cost(n: i32, edges: Vec<Vec<i32>>, query: Vec<Vec<i32>>) -> Vec<i32> {
        let n = n as usize;
        let mut uf = UnionFind::new(n);
        for e in &edges {
            uf.union(e[0] as usize, e[1] as usize);
        }
        let mut g = vec![-1i32; n];
        for e in &edges {
            let root = uf.find(e[0] as usize);
            g[root] &= e[2];
        }
        query
            .into_iter()
            .map(|q| {
                let (u, v) = (q[0] as usize, q[1] as usize);
                if u == v {
                    0
                } else {
                    let (a, b) = (uf.find(u), uf.find(v));
                    if a == b { g[a] } else { -1 }
                }
            })
            .collect()
    }
}
