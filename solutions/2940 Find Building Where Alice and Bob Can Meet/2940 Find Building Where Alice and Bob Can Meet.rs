// @desc see:https://leetcode.com/problems/find-building-where-alice-and-bob-can-meet/description/

struct BinaryIndexedTree {
    n: usize,
    c: Vec<i32>,
}

impl BinaryIndexedTree {
    const INF: i32 = 1 << 30;

    fn new(n: usize) -> Self {
        Self {
            n,
            c: vec![Self::INF; n + 1],
        }
    }

    fn update(&mut self, mut x: usize, v: i32) {
        while x <= self.n {
            self.c[x] = self.c[x].min(v);
            x += x & x.wrapping_neg();
        }
    }

    fn query(&self, mut x: usize) -> i32 {
        let mut mi = Self::INF;
        while x > 0 {
            mi = mi.min(self.c[x]);
            x -= x & x.wrapping_neg();
        }
        if mi == Self::INF {
            -1
        } else {
            mi
        }
    }
}

impl Solution {
    pub fn leftmost_building_queries(heights: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = heights.len();
        let m = queries.len();
        let qs: Vec<(usize, usize)> = queries
            .into_iter()
            .map(|q| (q[0].min(q[1]) as usize, q[0].max(q[1]) as usize))
            .collect();
        let mut idx: Vec<usize> = (0..m).collect();
        idx.sort_unstable_by(|&i, &j| qs[j].1.cmp(&qs[i].1));
        let mut s = heights.clone();
        s.sort_unstable();
        let mut ans = vec![0i32; m];
        let mut tree = BinaryIndexedTree::new(n);
        let mut j = n - 1;
        for i in idx {
            let (l, r) = qs[i];
            while j > r {
                let k = n - s.partition_point(|&v| v < heights[j]) + 1;
                tree.update(k, j as i32);
                j -= 1;
            }
            if l == r || heights[l] < heights[r] {
                ans[i] = r as i32;
            } else {
                let k = n - s.partition_point(|&v| v < heights[l]);
                ans[i] = tree.query(k);
            }
        }
        ans
    }
}
