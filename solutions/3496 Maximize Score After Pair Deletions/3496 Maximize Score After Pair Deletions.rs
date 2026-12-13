// @desc see:https://leetcode.com/problems/maximize-score-after-pair-deletions/description/

impl Solution {
    pub fn max_score(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut s = 0i64;
        let mut mi = i64::MAX;
        let mut t = i64::MAX;
        for i in 0..n {
            let x = nums[i] as i64;
            s += x;
            mi = mi.min(x);
            if i + 1 < n {
                t = t.min(x + nums[i + 1] as i64);
            }
        }
        if n % 2 == 1 {
            (s - mi) as i32
        } else {
            (s - t) as i32
        }
    }
}
