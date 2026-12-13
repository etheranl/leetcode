// @desc see:https://leetcode.com/problems/count-non-decreasing-arrays-with-given-digit-sums/description/

impl Solution {
    pub fn count_arrays(digit_sum: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut lookup = vec![Vec::new(); 51];
        for i in 0..=5000i32 {
            let mut x = i;
            let mut s = 0usize;
            while x > 0 {
                s += (x % 10) as usize;
                x /= 10;
            }
            lookup[s].push(i);
        }

        let mut dp = vec![(0i32, 1i64)];
        for ds in digit_sum {
            if ds < 0 || ds as usize >= lookup.len() {
                return 0;
            }
            let vals = &lookup[ds as usize];
            if vals.is_empty() {
                return 0;
            }
            let mut next = Vec::with_capacity(vals.len());
            let mut prefix = 0i64;
            let mut i = 0usize;
            for &v in vals {
                while i < dp.len() && dp[i].0 <= v {
                    prefix = (prefix + dp[i].1) % MOD;
                    i += 1;
                }
                if prefix > 0 {
                    next.push((v, prefix));
                }
            }
            if next.is_empty() {
                return 0;
            }
            dp = next;
        }

        dp.iter().fold(0i64, |acc, &(_, c)| (acc + c) % MOD) as i32
    }
}
