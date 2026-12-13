// @desc see:https://leetcode.com/problems/sum-of-consecutive-subarrays/description/

impl Solution {
    pub fn get_sum(nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut f = 1i64;
        let mut g = 1i64;
        let mut s = nums[0] as i64;
        let mut t = nums[0] as i64;
        let mut ans = nums[0] as i64;

        for w in nums.windows(2) {
            let x = w[0] as i64;
            let y = w[1] as i64;

            if y - x == 1 {
                f += 1;
                s = (s + f * y) % MOD;
                ans = (ans + s) % MOD;
            } else {
                f = 1;
                s = y;
            }

            if y - x == -1 {
                g += 1;
                t = (t + g * y) % MOD;
                ans = (ans + t) % MOD;
            } else {
                g = 1;
                t = y;
            }

            if (y - x).abs() != 1 {
                ans = (ans + y) % MOD;
            }
        }

        (ans % MOD) as i32
    }
}
