// @desc see:https://leetcode.com/problems/minimum-time-to-make-array-sum-at-most-x/description/

impl Solution {
    pub fn minimum_time(nums1: Vec<i32>, nums2: Vec<i32>, x: i32) -> i32 {
        let n = nums1.len();
        let mut s1 = 0i64;
        let mut s2 = 0i64;
        let mut nums: Vec<(i64, i64)> = nums1
            .into_iter()
            .zip(nums2)
            .map(|(a, b)| {
                let a = a as i64;
                let b = b as i64;
                s1 += a;
                s2 += b;
                (a, b)
            })
            .collect();
        nums.sort_unstable_by_key(|&(_, b)| b);

        let mut f = vec![0i64; n + 1];
        for (a, b) in nums {
            for j in (1..=n).rev() {
                f[j] = f[j].max(f[j - 1] + a + b * (j as i64));
            }
        }
        for (j, &fj) in f.iter().enumerate() {
            if s1 + s2 * (j as i64) - fj <= x as i64 {
                return j as i32;
            }
        }
        -1
    }
}
