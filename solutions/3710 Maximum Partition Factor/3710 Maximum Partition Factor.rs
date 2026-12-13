// @desc see:https://leetcode.com/problems/maximum-partition-factor/description/

impl Solution {
    pub fn max_partition_factor(points: Vec<Vec<i32>>) -> i32 {
        let n = points.len();
        let mut tuples = Vec::with_capacity(n * n.saturating_sub(1) / 2);
        for i in 0..n {
            for j in 0..i {
                let dis = (points[i][0] as i64 - points[j][0] as i64).abs()
                    + (points[i][1] as i64 - points[j][1] as i64).abs();
                tuples.push((dis, i, j));
            }
        }
        tuples.sort_unstable_by_key(|&(dis, _, _)| dis);

        struct UnionFind {
            fa: Vec<usize>,
            dis: Vec<u8>,
        }
        impl UnionFind {
            fn new(n: usize) -> Self {
                Self {
                    fa: (0..n).collect(),
                    dis: vec![0; n],
                }
            }
            fn find(&mut self, x: usize) -> usize {
                if self.fa[x] != x {
                    let p = self.fa[x];
                    let rt = self.find(p);
                    self.dis[x] ^= self.dis[p];
                    self.fa[x] = rt;
                }
                self.fa[x]
            }
            fn merge(&mut self, from: usize, to: usize) -> bool {
                let x = self.find(from);
                let y = self.find(to);
                if x == y {
                    return self.dis[from] != self.dis[to];
                }
                self.dis[x] = 1 ^ self.dis[to] ^ self.dis[from];
                self.fa[x] = y;
                true
            }
        }

        let mut uf = UnionFind::new(n);
        for (dis, x, y) in tuples {
            if !uf.merge(x, y) {
                return dis as i32;
            }
        }
        0
    }
}
