// @desc see:https://leetcode.com/problems/number-of-effective-subsequences/description/

impl Solution {
    pub fn count_effective(nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n = nums.len();
        let mut pow2 = vec![1i64; n + 1];
        for i in 1..=n {
            pow2[i] = pow2[i - 1] * 2 % MOD;
        }

        let or = nums.iter().fold(0usize, |acc, &x| acc | (x as usize));
        let w = (usize::BITS - or.leading_zeros()) as usize;
        let mut f = vec![0usize; 1 << w];
        for &x in &nums {
            f[x as usize] += 1;
        }
        for i in 0..w {
            if (or >> i) & 1 == 0 {
                continue;
            }
            for s in 0..(1usize << w) {
                if (s >> i) & 1 != 0 {
                    f[s] += f[s ^ (1 << i)];
                }
            }
        }

        let mut ans = pow2[n];
        let mut sub = or;
        loop {
            let sign: i64 = if (or ^ sub).count_ones() % 2 == 1 { -1 } else { 1 };
            ans = (ans - sign * pow2[f[sub]]) % MOD;
            if sub == 0 {
                break;
            }
            sub = (sub - 1) & or;
        }
        ((ans % MOD + MOD) % MOD) as i32
    }
}
