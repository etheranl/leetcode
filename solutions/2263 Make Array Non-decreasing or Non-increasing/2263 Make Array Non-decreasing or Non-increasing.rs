// @desc see:https://leetcode.com/problems/make-array-non-decreasing-or-non-increasing/description/

impl Solution {
    pub fn convert_array(nums: Vec<i32>) -> i32 {
        fn solve(nums: &[i32]) -> i32 {
            let max_v = (*nums.iter().max().unwrap_or(&0)).max(0) as usize;
            let mut f = vec![0i32; max_v + 1];
            for &x in nums {
                let mut mi = i32::MAX;
                for j in 0..=max_v {
                    mi = mi.min(f[j]);
                    f[j] = mi + (x - j as i32).abs();
                }
            }
            *f.iter().min().unwrap_or(&0)
        }

        let mut rev = nums.clone();
        rev.reverse();
        solve(&nums).min(solve(&rev))
    }
}
