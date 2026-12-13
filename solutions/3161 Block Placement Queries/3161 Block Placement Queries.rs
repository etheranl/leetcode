// @desc see:https://leetcode.com/problems/block-placement-queries/description/

use std::collections::BTreeSet;

struct MaxBit {
    n: usize,
    c: Vec<i32>,
}

impl MaxBit {
    fn new(n: usize) -> Self {
        Self {
            n,
            c: vec![0; n + 1],
        }
    }

    fn update(&mut self, mut x: usize, v: i32) {
        while x <= self.n {
            self.c[x] = self.c[x].max(v);
            x += x & x.wrapping_neg();
        }
    }

    fn query(&self, mut x: usize) -> i32 {
        let mut mx = 0;
        while x > 0 {
            mx = mx.max(self.c[x]);
            x -= x & x.wrapping_neg();
        }
        mx
    }
}

impl Solution {
    pub fn get_results(queries: Vec<Vec<i32>>) -> Vec<bool> {
        let mut m = 0;
        for q in &queries {
            m = m.max(q[1]);
        }

        let mut st = BTreeSet::new();
        st.insert(0);
        st.insert(m + 1);
        for q in &queries {
            if q[0] == 1 {
                st.insert(q[1]);
            }
        }

        let mut tree = MaxBit::new((m + 1) as usize);
        let mut pre = 0;
        for &x in &st {
            if x > 0 {
                tree.update(x as usize, x - pre);
                pre = x;
            }
        }

        let mut ans = Vec::new();
        for q in queries.iter().rev() {
            let x = q[1];
            if q[0] == 1 {
                let nxt = *st.range((x + 1)..).next().unwrap();
                let p = *st.range(..x).next_back().unwrap();
                st.remove(&x);
                tree.update(nxt as usize, nxt - p);
            } else {
                let p = *st.range(..=x).next_back().unwrap();
                ans.push(tree.query(p as usize) >= q[2] || x - p >= q[2]);
            }
        }
        ans.reverse();
        ans
    }
}
