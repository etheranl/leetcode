// @desc see:https://leetcode.com/problems/maximum-subarray-sum-after-multiplier/description/

impl Solution {
    pub fn max_subarray_sum(nums: Vec<i32>, k: i32) -> i64 {
        let inf = i64::MIN / 4;
        let k64 = k as i64;
        let mut f = [0i64, inf, inf, inf];
        let mut ans = inf;

        for num in nums {
            let x = num as i64;
            let nf0 = f[0].max(0) + x;
            let nf1 = f[0].max(f[1]).max(0) + x * k64;
            let nf2 = f[0].max(f[2]).max(0) + x / k64;
            let nf3 = f[1].max(f[2]).max(f[3]) + x;
            f = [nf0, nf1, nf2, nf3];
            ans = ans.max(f[0]).max(f[1]).max(f[2]).max(f[3]);
        }
        ans
    }
}
