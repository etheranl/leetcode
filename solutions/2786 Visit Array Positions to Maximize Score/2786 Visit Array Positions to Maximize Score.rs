// @desc see:https://leetcode.com/problems/visit-array-positions-to-maximize-score/description/

impl Solution {
    pub fn max_score(nums: Vec<i32>, x: i32) -> i64 {
        const INF: i64 = 1i64 << 40;
        let mut f = [-INF, -INF];
        f[(nums[0] & 1) as usize] = nums[0] as i64;
        let x = x as i64;
        for &v in &nums[1..] {
            let p = (v & 1) as usize;
            f[p] = f[p].max(f[p ^ 1] - x) + v as i64;
        }
        f[0].max(f[1])
    }
}
