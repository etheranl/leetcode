// @desc see:https://leetcode.com/problems/maximize-amount-after-two-days-of-conversions/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_amount(
        initial_currency: String,
        pairs1: Vec<Vec<String>>,
        rates1: Vec<f64>,
        pairs2: Vec<Vec<String>>,
        rates2: Vec<f64>,
    ) -> f64 {
        fn build(
            pairs: &[Vec<String>],
            rates: &[f64],
            init: &str,
        ) -> HashMap<String, f64> {
            let mut g: HashMap<String, Vec<(String, f64)>> = HashMap::new();
            for i in 0..pairs.len() {
                let a = &pairs[i][0];
                let b = &pairs[i][1];
                let r = rates[i];
                g.entry(a.clone()).or_default().push((b.clone(), r));
                g.entry(b.clone()).or_default().push((a.clone(), 1.0 / r));
            }
            let mut d = HashMap::new();
            let mut stack = vec![(init.to_string(), 1.0f64)];
            d.insert(init.to_string(), 1.0f64);
            while let Some((cur, val)) = stack.pop() {
                if let Some(edges) = g.get(&cur) {
                    for (nxt, r) in edges {
                        if !d.contains_key(nxt) {
                            let nv = val * r;
                            d.insert(nxt.clone(), nv);
                            stack.push((nxt.clone(), nv));
                        }
                    }
                }
            }
            d
        }

        let d1 = build(&pairs1, &rates1, &initial_currency);
        let d2 = build(&pairs2, &rates2, &initial_currency);
        let mut ans = 0.0f64;
        for (cur, r2) in &d2 {
            if let Some(&r1) = d1.get(cur) {
                ans = ans.max(r1 / r2);
            }
        }
        ans
    }
}
