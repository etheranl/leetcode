// @desc see:https://leetcode.com/problems/find-beautiful-indices-in-the-given-array-i/description/

impl Solution {
    pub fn beautiful_indices(s: String, a: String, b: String, k: i32) -> Vec<i32> {
        fn kmp_find(s: &[u8], pat: &[u8]) -> Vec<i32> {
            let m = pat.len();
            let mut lps = vec![0usize; m];
            let mut len = 0;
            for i in 1..m {
                while len > 0 && pat[i] != pat[len] {
                    len = lps[len - 1];
                }
                if pat[i] == pat[len] {
                    len += 1;
                    lps[i] = len;
                }
            }
            let mut res = Vec::new();
            let mut j = 0;
            for i in 0..s.len() {
                while j > 0 && s[i] != pat[j] {
                    j = lps[j - 1];
                }
                if s[i] == pat[j] {
                    j += 1;
                    if j == m {
                        res.push((i + 1 - m) as i32);
                        j = lps[j - 1];
                    }
                }
            }
            res
        }

        let sb = s.as_bytes();
        let a_idx = kmp_find(sb, a.as_bytes());
        let b_idx = kmp_find(sb, b.as_bytes());
        let mut ans = Vec::new();
        let mut i = 0;
        let mut j = 0;
        while i < a_idx.len() && j < b_idx.len() {
            if (a_idx[i] - b_idx[j]).abs() <= k {
                ans.push(a_idx[i]);
                i += 1;
            } else if a_idx[i] - b_idx[j] > k {
                j += 1;
            } else {
                i += 1;
            }
        }
        ans
    }
}
