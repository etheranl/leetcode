// @desc see:https://leetcode.com/problems/count-the-number-of-infection-sequences/description/

impl Solution {
    pub fn number_of_sequence(n: i32, sick: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        fn qpow(mut a: i64, mut n: i64) -> i64 {
            let mut ans = 1i64;
            while n > 0 {
                if n & 1 == 1 {
                    ans = ans * a % MOD;
                }
                a = a * a % MOD;
                n >>= 1;
            }
            ans
        }

        let m = sick.len();
        let mut nums = vec![0i32; m + 1];
        nums[0] = sick[0];
        nums[m] = n - sick[m - 1] - 1;
        for i in 1..m {
            nums[i] = sick[i] - sick[i - 1] - 1;
        }
        let s: usize = nums.iter().map(|&x| x as usize).sum();
        let mut fac = vec![1i64; s + 1];
        for i in 1..=s {
            fac[i] = fac[i - 1] * i as i64 % MOD;
        }
        let mut ans = fac[s];
        for &x in &nums {
            if x > 0 {
                ans = ans * qpow(fac[x as usize], MOD - 2) % MOD;
            }
        }
        for i in 1..(nums.len() - 1) {
            if nums[i] > 1 {
                ans = ans * qpow(2, (nums[i] - 1) as i64) % MOD;
            }
        }
        ans as i32
    }
}
