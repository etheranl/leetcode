// @desc see:https://leetcode.com/problems/minimum-cost-to-equalize-array/description/

impl Solution {
    pub fn min_cost_to_equalize_array(nums: Vec<i32>, cost1: i32, cost2: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n = nums.len() as i64;
        let m = *nums.iter().min().unwrap() as i64;
        let big_m = *nums.iter().max().unwrap() as i64;
        let (c1, c2) = (cost1 as i64, cost2 as i64);

        let sum: i64 = nums.iter().map(|&x| x as i64).sum();
        let base = n * big_m - sum;
        if n <= 2 || c1 * 2 <= c2 {
            return (base % MOD * (c1 % MOD) % MOD) as i32;
        }

        let f = |x: i64| -> i64 {
            let s = base + (x - big_m) * n;
            let d = x - m;
            let opt1 = (s / 2) * c2 + (s % 2) * c1;
            let opt2 = (s - d) * c2 + (d * 2 - s) * c1;
            opt1.max(opt2)
        };

        let i = (n * big_m - m * 2 - base + n - 3) / (n - 2);
        let ans = if i <= big_m {
            f(big_m).min(f(big_m + 1))
        } else {
            f(big_m).min(f(i - 1)).min(f(i)).min(f(i + 1))
        };
        (ans % MOD) as i32
    }
}
