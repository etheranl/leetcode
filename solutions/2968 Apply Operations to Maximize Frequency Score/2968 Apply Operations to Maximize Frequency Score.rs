// @desc see:https://leetcode.com/problems/apply-operations-to-maximize-frequency-score/description/

impl Solution {
    pub fn max_frequency_score(mut nums: Vec<i32>, k: i64) -> i32 {
        nums.sort_unstable();
        let n = nums.len();
        let mut s = vec![0i64; n + 1];
        for i in 1..=n {
            s[i] = s[i - 1] + nums[i - 1] as i64;
        }
        let mut l = 0usize;
        let mut r = n;
        while l < r {
            let mid = (l + r + 1) >> 1;
            let mut ok = false;
            for i in 0..=(n - mid) {
                let j = i + mid;
                let m = (i + j) / 2;
                let x = nums[m] as i64;
                let left = (m - i) as i64 * x - (s[m] - s[i]);
                let right = (s[j] - s[m]) - (j - m) as i64 * x;
                if left + right <= k {
                    ok = true;
                    break;
                }
            }
            if ok {
                l = mid;
            } else {
                r = mid - 1;
            }
        }
        l as i32
    }
}
