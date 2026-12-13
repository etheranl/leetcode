// @desc see:https://leetcode.com/problems/xor-after-range-multiplication-queries-ii/description/

impl Solution {
    pub fn xor_after_queries(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut nums: Vec<i64> = nums.into_iter().map(|x| x as i64).collect();
        let n = nums.len();
        let b = (n as f64).sqrt() as usize + 1;

        let mut events = vec![Vec::new(); b + 1];
        for k in 1..=b {
            events[k] = vec![Vec::new(); k];
        }

        let qpow = |mut a: i64, mut e: i64| -> i64 {
            let mut res = 1i64;
            a %= MOD;
            while e > 0 {
                if (e & 1) == 1 {
                    res = res * a % MOD;
                }
                a = a * a % MOD;
                e >>= 1;
            }
            res
        };

        for q in queries {
            let (l, r, k, v) = (q[0] as usize, q[1] as usize, q[2] as usize, q[3] as i64);
            if k > b {
                let mut idx = l;
                while idx <= r {
                    nums[idx] = nums[idx] * v % MOD;
                    idx += k;
                }
            } else {
                let res = l % k;
                let t1 = (l - res) / k;
                let t2 = (r - res) / k;
                events[k][res].push((t1, v));
                if t2 + 1 <= (n - 1 - res) / k {
                    events[k][res].push((t2 + 1, qpow(v, MOD - 2)));
                }
            }
        }

        for k in 1..=b {
            for res in 0..k {
                let ev = &mut events[k][res];
                if ev.is_empty() {
                    continue;
                }
                ev.sort_unstable_by_key(|p| p.0);
                let mut comp: Vec<(usize, i64)> = Vec::with_capacity(ev.len());
                for &(t, v) in ev.iter() {
                    if let Some(last) = comp.last_mut() {
                        if last.0 == t {
                            last.1 = last.1 * v % MOD;
                            continue;
                        }
                    }
                    comp.push((t, v));
                }
                let mut cur = 1i64;
                let mut ptr = 0usize;
                let mut t = 0usize;
                let mut idx = res;
                while idx < n {
                    while ptr < comp.len() && comp[ptr].0 == t {
                        cur = cur * comp[ptr].1 % MOD;
                        ptr += 1;
                    }
                    nums[idx] = nums[idx] * cur % MOD;
                    idx += k;
                    t += 1;
                }
            }
        }

        nums.into_iter().fold(0i32, |acc, x| acc ^ (x as i32))
    }
}
