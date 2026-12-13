// @desc see:https://leetcode.com/problems/valid-subarrays-with-exactly-one-peak/description/

impl Solution {
    pub fn valid_subarrays(nums: Vec<i32>, k: i32) -> i64 {
        let n = nums.len();
        if n < 3 {
            return 0;
        }
        let k = k as usize;
        let mut peaks = Vec::new();
        for i in 1..n - 1 {
            if nums[i] > nums[i - 1] && nums[i] > nums[i + 1] {
                peaks.push(i);
            }
        }

        let mut ans = 0i64;
        for (j, &p) in peaks.iter().enumerate() {
            let mut left_min = p.saturating_sub(k);
            if j > 0 {
                left_min = left_min.max(peaks[j - 1] + 1);
            }
            let mut right_max = (p + k).min(n - 1);
            if j + 1 < peaks.len() {
                right_max = right_max.min(peaks[j + 1] - 1);
            }
            ans += (p - left_min + 1) as i64 * (right_max - p + 1) as i64;
        }
        ans
    }
}
