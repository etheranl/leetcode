// @desc see:https://leetcode.com/problems/sum-of-increasing-product-blocks/description/

impl Solution {
    pub fn sum_of_blocks(n: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut ans = 0i64;
        let mut k = 1i64;
        for i in 1..=(n as i64) {
            let mut x = 1i64;
            for j in k..(k + i) {
                x = x * j % MOD;
            }
            ans = (ans + x) % MOD;
            k += i;
        }
        ans as i32
    }
}
