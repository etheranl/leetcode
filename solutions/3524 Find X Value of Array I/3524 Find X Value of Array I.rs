// @desc see:https://leetcode.com/problems/find-x-value-of-array-i/description/

impl Solution {
    pub fn result_array(nums: Vec<i32>, k: i32) -> Vec<i64> {
        let ku = k as usize;
        let mut ans = vec![0i64; ku];
        let mut f = vec![0i64; ku];
        for x in nums {
            let xm = x.rem_euclid(k) as usize;
            let mut g = vec![0i64; ku];
            for r in 0..ku {
                g[r * xm % ku] += f[r];
            }
            g[xm] += 1;
            for r in 0..ku {
                ans[r] += g[r];
            }
            f = g;
        }
        ans
    }
}
