// @desc see:https://leetcode.com/problems/maximum-strength-of-k-disjoint-subarrays/description/

impl Solution {
    pub fn maximum_strength(nums: Vec<i32>, k: i32) -> i64 {
        let k = k as usize;
        let inf = i64::MIN / 2;
        let mut f = vec![[inf, inf]; k + 1];
        f[0][0] = 0;
        for &x in &nums {
            let mut nf = vec![[inf, inf]; k + 1];
            for j in 0..=k {
                let sign = if j & 1 == 1 { 1i64 } else { -1i64 };
                let val = sign * x as i64 * (k - j + 1) as i64;
                nf[j][0] = f[j][0].max(f[j][1]);
                if f[j][1] != inf {
                    nf[j][1] = nf[j][1].max(f[j][1] + val);
                }
                if j > 0 {
                    let prev = f[j - 1][0].max(f[j - 1][1]);
                    if prev != inf {
                        nf[j][1] = nf[j][1].max(prev + val);
                    }
                }
            }
            f = nf;
        }
        f[k][0].max(f[k][1])
    }
}
