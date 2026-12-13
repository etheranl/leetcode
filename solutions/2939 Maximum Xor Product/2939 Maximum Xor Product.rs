// @desc see:https://leetcode.com/problems/maximum-xor-product/description/

impl Solution {
    pub fn maximum_xor_product(a: i64, b: i64, n: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut ax = (a >> n) << n;
        let mut bx = (b >> n) << n;
        for i in (0..n).rev() {
            let x = (a >> i) & 1;
            let y = (b >> i) & 1;
            if x == y {
                ax |= 1i64 << i;
                bx |= 1i64 << i;
            } else if ax < bx {
                ax |= 1i64 << i;
            } else {
                bx |= 1i64 << i;
            }
        }
        ax %= MOD;
        bx %= MOD;
        (ax * bx % MOD) as i32
    }
}
