// @desc see:https://leetcode.com/problems/elevator-requests-iv/description/

use std::collections::HashMap;

impl Solution {
    pub fn elevator_requests(n: i32, start: i32, requests: Vec<Vec<i32>>) -> i64 {
        let _ = n;
        let mut lookup: HashMap<i32, i32> = HashMap::new();
        for req in requests {
            let a = req[0];
            let f = req[1];
            lookup
                .entry(f)
                .and_modify(|prev| {
                    if a > *prev {
                        *prev = a;
                    }
                })
                .or_insert(a);
        }

        let mut pairs: Vec<(i64, i64)> = lookup
            .into_iter()
            .map(|(f, a)| (f as i64, a as i64))
            .collect();
        pairs.sort_unstable_by_key(|p| p.0);

        let m = pairs.len();
        let start = start as i64;
        if m == 1 {
            return (start - pairs[0].0).abs().max(pairs[0].1);
        }

        const INF: i64 = i64::MAX / 4;
        let mut dp0 = vec![INF; m];
        let mut dp1 = vec![INF; m];
        let mut ndp0 = vec![INF; m];
        let mut ndp1 = vec![INF; m];
        dp0[1] = (start - pairs[0].0).abs().max(pairs[0].1);
        dp1[0] = (start - pairs[m - 1].0).abs().max(pairs[m - 1].1);

        let mut result = INF;
        for l in (1..m).rev() {
            ndp0.fill(INF);
            ndp1.fill(INF);
            let limit = m - l;
            for i in 0..=limit {
                let j = i + l - 1;
                if dp0[i] < INF {
                    let cur = dp0[i];
                    let x = pairs[i - 1].0;
                    if l == 1 {
                        result = result.min((cur + (x - pairs[i].0).abs()).max(pairs[i].1));
                    } else {
                        let c_left = (cur + (x - pairs[i].0).abs()).max(pairs[i].1);
                        ndp0[i + 1] = ndp0[i + 1].min(c_left);
                        let c_right = (cur + (x - pairs[j].0).abs()).max(pairs[j].1);
                        ndp1[i] = ndp1[i].min(c_right);
                    }
                }
                if dp1[i] < INF {
                    let cur = dp1[i];
                    let x = pairs[j + 1].0;
                    if l == 1 {
                        result = result.min((cur + (x - pairs[i].0).abs()).max(pairs[i].1));
                    } else {
                        let c_left = (cur + (x - pairs[i].0).abs()).max(pairs[i].1);
                        ndp0[i + 1] = ndp0[i + 1].min(c_left);
                        let c_right = (cur + (x - pairs[j].0).abs()).max(pairs[j].1);
                        ndp1[i] = ndp1[i].min(c_right);
                    }
                }
            }
            std::mem::swap(&mut dp0, &mut ndp0);
            std::mem::swap(&mut dp1, &mut ndp1);
        }

        result
    }
}
