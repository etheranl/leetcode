// @desc see:https://leetcode.com/problems/check-for-contradictions-in-equations/description/

use std::collections::HashMap;

impl Solution {
    pub fn check_contradictions(equations: Vec<Vec<String>>, values: Vec<f64>) -> bool {
        fn find(x: usize, p: &mut [usize], w: &mut [f64]) -> usize {
            if p[x] != x {
                let root = find(p[x], p, w);
                w[x] *= w[p[x]];
                p[x] = root;
            }
            p[x]
        }

        let mut d: HashMap<String, usize> = HashMap::new();
        let mut n = 0usize;
        for e in &equations {
            for s in e {
                if !d.contains_key(s) {
                    d.insert(s.clone(), n);
                    n += 1;
                }
            }
        }

        let mut p: Vec<usize> = (0..n).collect();
        let mut w = vec![1.0f64; n];

        for (i, e) in equations.iter().enumerate() {
            let a = d[&e[0]];
            let b = d[&e[1]];
            let v = values[i];
            let pa = find(a, &mut p, &mut w);
            let pb = find(b, &mut p, &mut w);
            if pa != pb {
                p[pb] = pa;
                w[pb] = v * w[a] / w[b];
            } else if (v * w[a] - w[b]).abs() >= 1e-5 {
                return true;
            }
        }

        false
    }
}
