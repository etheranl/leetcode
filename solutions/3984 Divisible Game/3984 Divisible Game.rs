// @desc see:https://leetcode.com/problems/divisible-game/description/

use std::collections::HashMap;
use std::sync::OnceLock;

static SPF: OnceLock<Vec<i32>> = OnceLock::new();

fn get_spf() -> &'static [i32] {
    SPF.get_or_init(|| {
        const MX: usize = 1_000_001;
        let mut spf = vec![0i32; MX];
        for i in 2..MX {
            if spf[i] == 0 {
                spf[i] = i as i32;
                if i * i < MX {
                    for j in (i * i..MX).step_by(i) {
                        if spf[j] == 0 {
                            spf[j] = i as i32;
                        }
                    }
                }
            }
        }
        spf
    })
}

impl Solution {
    pub fn divisible_game(nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let spf = get_spf();
        let n = nums.len();
        let mut sum = vec![0i64; n + 1];
        for (i, &x) in nums.iter().enumerate() {
            sum[i + 1] = sum[i] + x as i64;
        }
        if sum[n] == n as i64 {
            return (MOD - 2) as i32;
        }

        let mut f: HashMap<i32, i64> = HashMap::new();
        let mut last: HashMap<i32, usize> = HashMap::new();
        let mut max_diff = i64::MIN;
        let mut best_k = 0i32;

        for (i, &x) in nums.iter().enumerate() {
            let mut y = x;
            while y > 1 {
                let p = spf[y as usize];
                while y % p == 0 {
                    y /= p;
                }
                let prev_f = *f.get(&p).unwrap_or(&0);
                let prev_idx = *last.get(&p).unwrap_or(&0);
                let diff = (prev_f - sum[i] + sum[prev_idx]).max(0) + x as i64;
                f.insert(p, diff);
                if diff > max_diff || (diff == max_diff && p < best_k) {
                    max_diff = diff;
                    best_k = p;
                }
                last.insert(p, i + 1);
            }
        }

        ((max_diff % MOD) * (best_k as i64) % MOD) as i32
    }
}
