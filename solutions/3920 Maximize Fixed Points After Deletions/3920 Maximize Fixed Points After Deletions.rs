// @desc see:https://leetcode.com/problems/maximize-fixed-points-after-deletions/description/

impl Solution {
    pub fn max_fixed_points(nums: Vec<i32>) -> i32 {
        let mut envelopes: Vec<(i64, i64)> = nums
            .into_iter()
            .enumerate()
            .filter_map(|(i, x)| {
                let i = i as i64;
                let x = x as i64;
                if i >= x {
                    Some((x, i - x))
                } else {
                    None
                }
            })
            .collect();

        envelopes.sort_unstable_by(|a, b| a.0.cmp(&b.0).then(b.1.cmp(&a.1)));

        let mut g: Vec<i64> = Vec::new();
        for (_, h) in envelopes {
            let j = g.partition_point(|&v| v <= h);
            if j < g.len() {
                g[j] = h;
            } else {
                g.push(h);
            }
        }
        g.len() as i32
    }
}
