// @desc see:https://leetcode.com/problems/maximum-average-subarray-ii/description/

impl Solution {
    pub fn find_max_average(nums: Vec<i32>, k: i32) -> f64 {
        let k = k as usize;
        let eps = 1e-5;
        let mut l = *nums.iter().min().unwrap() as f64;
        let mut r = *nums.iter().max().unwrap() as f64;

        let check = |v: f64| -> bool {
            let mut s: f64 = nums[..k].iter().map(|&x| x as f64 - v).sum();
            if s >= 0.0 {
                return true;
            }
            let mut t = 0.0_f64;
            let mut mi = 0.0_f64;
            for i in k..nums.len() {
                s += nums[i] as f64 - v;
                t += nums[i - k] as f64 - v;
                mi = mi.min(t);
                if s >= mi {
                    return true;
                }
            }
            false
        };

        while r - l >= eps {
            let mid = (l + r) / 2.0;
            if check(mid) {
                l = mid;
            } else {
                r = mid;
            }
        }
        l
    }
}
