// @desc see:https://leetcode.com/problems/minimum-substring-partition-of-equal-character-frequency/description/

impl Solution {
    pub fn minimum_substrings_in_partition(s: String) -> i32 {
        let bytes = s.as_bytes();
        let n = bytes.len();
        let mut dp = vec![i32::MAX; n + 1];
        dp[n] = 0;

        for i in (0..n).rev() {
            let mut cnt = [0usize; 26];
            let mut distinct = 0usize;
            let mut max_freq = 0usize;
            for j in i..n {
                let c = (bytes[j] - b'a') as usize;
                if cnt[c] == 0 {
                    distinct += 1;
                }
                cnt[c] += 1;
                max_freq = max_freq.max(cnt[c]);
                if distinct * max_freq == j - i + 1 {
                    dp[i] = dp[i].min(1 + dp[j + 1]);
                }
            }
        }
        dp[0]
    }
}
