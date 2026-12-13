// @desc see:https://leetcode.com/problems/minimum-total-cost-to-process-all-elements/description/

impl Solution {
    pub fn minimum_cost(nums: Vec<i32>, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let k = k as i64;
        let mut cnt = 0i64;
        let mut cur = k;

        for &x in &nums {
            let x = x as i64;
            let diff = x - cur;
            if diff > 0 {
                let m = (diff + k - 1) / k;
                cur += m * k;
                cnt += m;
            }
            cur -= x;
        }

        cnt %= MOD;
        ((cnt + 1) * cnt / 2 % MOD) as i32
    }
}
