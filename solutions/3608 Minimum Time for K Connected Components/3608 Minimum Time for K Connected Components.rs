// @desc see:https://leetcode.com/problems/minimum-time-for-k-connected-components/description/

impl Solution {
    pub fn min_time(n: i32, mut edges: Vec<Vec<i32>>, k: i32) -> i32 {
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

            fn find(&mut self, x: usize) -> usize {
                if self.p[x] != x {
                    self.p[x] = self.find(self.p[x]);
                }
                self.p[x]
            }

            fn union(&mut self, a: usize, b: usize) -> bool {
                let pa = self.find(a);
                let pb = self.find(b);
                if pa == pb {
                    return false;
                }
                if self.size[pa] > self.size[pb] {
                    self.p[pb] = pa;
                    self.size[pa] += self.size[pb];
                } else {
                    self.p[pa] = pb;
                    self.size[pb] += self.size[pa];
                }
                true
            }
        }

        edges.sort_unstable_by_key(|e| e[2]);
        let mut uf = UnionFind::new(n as usize);
        let mut cnt = n;

        for e in edges.iter().rev() {
            if uf.union(e[0] as usize, e[1] as usize) {
                cnt -= 1;
                if cnt < k {
                    return e[2];
                }
            }
        }

        0
    }
}
