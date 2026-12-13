// @desc see:https://leetcode.com/problems/maximum-points-activated-with-one-addition/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_activated(points: Vec<Vec<i32>>) -> i32 {
        let n = points.len();
        let mut parent: Vec<usize> = (0..n).collect();
        let mut size = vec![1i32; n];

        fn find(parent: &mut [usize], mut x: usize) -> usize {
            while parent[x] != x {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            x
        }

        fn union(parent: &mut [usize], size: &mut [i32], a: usize, b: usize) {
            let mut pa = find(parent, a);
            let mut pb = find(parent, b);
            if pa == pb {
                return;
            }
            if size[pa] < size[pb] {
                std::mem::swap(&mut pa, &mut pb);
            }
            parent[pb] = pa;
            size[pa] += size[pb];
        }

        let mut fx = HashMap::with_capacity(n);
        let mut fy = HashMap::with_capacity(n);
        for (i, p) in points.iter().enumerate() {
            if let Some(&j) = fx.get(&p[0]) {
                union(&mut parent, &mut size, i, j);
            } else {
                fx.insert(p[0], i);
            }
            if let Some(&j) = fy.get(&p[1]) {
                union(&mut parent, &mut size, i, j);
            } else {
                fy.insert(p[1], i);
            }
        }

        let mut mx1 = 0;
        let mut mx2 = 0;
        for i in 0..n {
            if parent[i] == i {
                let sz = size[i];
                if sz > mx1 {
                    mx2 = mx1;
                    mx1 = sz;
                } else if sz > mx2 {
                    mx2 = sz;
                }
            }
        }
        mx1 + mx2 + 1
    }
}
