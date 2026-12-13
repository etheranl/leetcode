// @desc see:https://leetcode.com/problems/maximum-score-using-exactly-k-pairs/description/

impl Solution {
    pub fn max_score(nums1: Vec<i32>, nums2: Vec<i32>, k: i32) -> i64 {
        let n = nums1.len();
        let m = nums2.len();
        let k = k as usize;
        let neg = i64::MIN / 4;
        let mut prev = vec![vec![neg; k + 1]; m + 1];

        for i in 0..=n {
            let mut curr = vec![vec![neg; k + 1]; m + 1];
            if i == 0 {
                curr[0][0] = 0;
            }
            for j in 0..=m {
                for t in 0..=k {
                    if i > 0 {
                        curr[j][t] = curr[j][t].max(prev[j][t]);
                    }
                    if j > 0 {
                        curr[j][t] = curr[j][t].max(curr[j - 1][t]);
                    }
                    if i > 0 && j > 0 && t > 0 {
                        let prod = nums1[i - 1] as i64 * nums2[j - 1] as i64;
                        curr[j][t] = curr[j][t].max(prev[j - 1][t - 1] + prod);
                    }
                }
            }
            prev = curr;
        }

        prev[m][k]
    }
}
