// @desc see:https://leetcode.com/problems/number-of-zigzag-arrays-i/description/

impl Solution {
    pub fn zig_zag_arrays(n: i32, l: i32, r: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let m = (r - l + 1) as usize;
        let mut up = vec![1i64; m];
        let mut down = vec![1i64; m];

        for _ in 1..n {
            let mut pre = vec![0i64; m + 1];
            let mut suf = vec![0i64; m + 1];
            for i in 0..m {
                pre[i + 1] = (pre[i] + down[i]) % MOD;
            }
            for i in (0..m).rev() {
                suf[i] = (suf[i + 1] + up[i]) % MOD;
            }
            for i in 0..m {
                up[i] = pre[i];
                down[i] = suf[i + 1];
            }
        }

        let mut ans = 0i64;
        for i in 0..m {
            ans = (ans + up[i] + down[i]) % MOD;
        }
        ans as i32
    }
}
