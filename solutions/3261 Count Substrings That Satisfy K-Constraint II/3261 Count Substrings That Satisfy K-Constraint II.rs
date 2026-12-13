// @desc see:https://leetcode.com/problems/count-substrings-that-satisfy-k-constraint-ii/description/

impl Solution {
    pub fn count_k_constraint_substrings(s: String, k: i32, queries: Vec<Vec<i32>>) -> Vec<i64> {
        let s = s.as_bytes();
        let n = s.len();
        let k = k as usize;
        let mut cnt = [0usize; 2];
        let mut d = vec![n; n];
        let mut pre = vec![0i64; n + 1];
        let mut i = 0;
        for j in 0..n {
            cnt[(s[j] - b'0') as usize] += 1;
            while cnt[0] > k && cnt[1] > k {
                d[i] = j;
                cnt[(s[i] - b'0') as usize] -= 1;
                i += 1;
            }
            pre[j + 1] = pre[j] + (j - i + 1) as i64;
        }
        queries
            .into_iter()
            .map(|q| {
                let l = q[0] as usize;
                let r = q[1] as usize;
                let p = (r + 1).min(d[l]);
                let len = (p - l) as i64;
                len * (len + 1) / 2 + pre[r + 1] - pre[p]
            })
            .collect()
    }
}
