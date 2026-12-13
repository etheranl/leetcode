// @desc see:https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths-ii/description/

struct PersistentUnionFind {
    rank: Vec<usize>,
    parent: Vec<usize>,
    version: Vec<i64>,
}

impl PersistentUnionFind {
    fn new(n: usize) -> Self {
        Self {
            rank: vec![0; n],
            parent: (0..n).collect(),
            version: vec![0; n],
        }
    }

    fn find(&self, mut x: usize, t: i64) -> usize {
        while self.parent[x] != x && self.version[x] < t {
            x = self.parent[x];
        }
        x
    }

    fn union(&mut self, a: usize, b: usize, t: i64) {
        let pa = self.find(a, i64::MAX);
        let pb = self.find(b, i64::MAX);
        if pa == pb {
            return;
        }
        if self.rank[pa] > self.rank[pb] {
            self.version[pb] = t;
            self.parent[pb] = pa;
        } else {
            self.version[pa] = t;
            self.parent[pa] = pb;
            if self.rank[pa] == self.rank[pb] {
                self.rank[pb] += 1;
            }
        }
    }
}

pub struct DistanceLimitedPathsExist {
    puf: PersistentUnionFind,
}

impl DistanceLimitedPathsExist {
    pub fn new(n: i32, mut edge_list: Vec<Vec<i32>>) -> Self {
        edge_list.sort_unstable_by_key(|e| e[2]);
        let mut puf = PersistentUnionFind::new(n as usize);
        for edge in edge_list {
            puf.union(edge[0] as usize, edge[1] as usize, edge[2] as i64);
        }
        Self { puf }
    }

    pub fn query(&self, p: i32, q: i32, limit: i32) -> bool {
        let limit = limit as i64;
        self.puf.find(p as usize, limit) == self.puf.find(q as usize, limit)
    }
}
