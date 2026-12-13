// @desc see:https://leetcode.com/problems/find-beautiful-indices-in-the-given-array-ii/description/

impl Solution {
    pub fn beautiful_indices(s: String, a: String, b: String, k: i32) -> Vec<i32> {
        fn kmp(text: &[u8], pat: &[u8]) -> Vec<i32> {
            let n = text.len();
            let m = pat.len();
            if m == 0 || m > n {
                return Vec::new();
            }
            let mut lps = vec![0usize; m];
            let mut len = 0usize;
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
            let mut j = 0usize;
            for i in 0..n {
                while j > 0 && text[i] != pat[j] {
                    j = lps[j - 1];
                }
                if text[i] == pat[j] {
                    j += 1;
                }
                if j == m {
                    res.push((i + 1 - m) as i32);
                    j = lps[j - 1];
                }
            }
            res
        }

        let a_idx = kmp(s.as_bytes(), a.as_bytes());
        let b_idx = kmp(s.as_bytes(), b.as_bytes());
        let mut ans = Vec::new();
        let mut j = 0usize;
        for &idx in &a_idx {
            while j < b_idx.len() && b_idx[j] < idx - k {
                j += 1;
            }
            if j < b_idx.len() && b_idx[j] <= idx + k {
                ans.push(idx);
            }
        }
        ans
    }
}
