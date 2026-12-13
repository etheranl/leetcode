// @desc see:https://leetcode.com/problems/maximum-weighted-k-edge-path/description/

impl Solution {
    pub fn max_weight(n: i32, edges: Vec<Vec<i32>>, k: i32, t: i32) -> i32 {
        let n = n as usize;
        let k = k as usize;
        if k >= n || t <= 0 {
            return -1;
        }
        let tu = t as usize;
        let words = (tu + 63) / 64;
        let last_bits = tu % 64;
        let top_mask = if last_bits == 0 {
            u64::MAX
        } else {
            (1u64 << last_bits) - 1
        };

        let mut dp = vec![vec![0u64; words]; n];
        for row in &mut dp {
            row[0] = 1;
        }

        for _ in 0..k {
            let mut next = vec![vec![0u64; words]; n];
            let mut any = false;
            for e in &edges {
                let u = e[0] as usize;
                let v = e[1] as usize;
                let w = e[2] as usize;
                if w >= tu {
                    continue;
                }
                let sw = w / 64;
                let sb = w % 64;
                for idx in sw..words {
                    let mut val = dp[u][idx - sw] << sb;
                    if sb > 0 && idx > sw {
                        val |= dp[u][idx - sw - 1] >> (64 - sb);
                    }
                    if idx == words - 1 {
                        val &= top_mask;
                    }
                    if val != 0 {
                        next[v][idx] |= val;
                        any = true;
                    }
                }
            }
            if !any {
                return -1;
            }
            dp = next;
        }

        let mut all = vec![0u64; words];
        for row in &dp {
            for idx in 0..words {
                all[idx] |= row[idx];
            }
        }

        for wi in (0..words).rev() {
            if all[wi] != 0 {
                return (wi * 64 + (63 - all[wi].leading_zeros() as usize)) as i32;
            }
        }
        -1
    }
}
