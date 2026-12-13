// @desc see:https://leetcode.com/problems/minimum-time-to-kill-all-monsters/description/

impl Solution {
    pub fn minimum_time(power: Vec<i32>) -> i64 {
        let n = power.len();
        let total = 1usize << n;
        let mut f = vec![-1i64; total];

        fn dfs(mask: usize, n: usize, power: &[i32], f: &mut [i64]) -> i64 {
            if mask == 0 {
                return 0;
            }
            if f[mask] != -1 {
                return f[mask];
            }
            let mut best = 1_000_000_000_000_000_000i64;
            let gain = 1 + (n as i64 - mask.count_ones() as i64);
            for (i, &x) in power.iter().enumerate() {
                if (mask >> i) & 1 == 1 {
                    let cost = (x as i64 + gain - 1) / gain;
                    best = best.min(dfs(mask ^ (1 << i), n, power, f) + cost);
                }
            }
            f[mask] = best;
            best
        }

        dfs(total - 1, n, &power, &mut f)
    }
}
