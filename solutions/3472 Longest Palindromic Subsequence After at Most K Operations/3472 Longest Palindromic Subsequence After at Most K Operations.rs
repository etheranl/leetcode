// @desc see:https://leetcode.com/problems/longest-palindromic-subsequence-after-at-most-k-operations/description/

impl Solution {
    pub fn longest_palindromic_subsequence(s: String, k: i32) -> i32 {
        let b = s.as_bytes();
        let n = b.len();
        let k = k as usize;
        let mut f = vec![vec![vec![-1i32; k + 1]; n]; n];

        fn dfs(i: usize, j: usize, k: usize, b: &[u8], f: &mut [Vec<Vec<i32>>]) -> i32 {
            if i > j {
                return 0;
            }
            if i == j {
                return 1;
            }
            if f[i][j][k] != -1 {
                return f[i][j][k];
            }
            let mut res = dfs(i + 1, j, k, b, f).max(dfs(i, j - 1, k, b, f));
            let d = (b[i] as i32 - b[j] as i32).abs() as usize;
            let t = d.min(26 - d);
            if t <= k {
                res = res.max(2 + dfs(i + 1, j - 1, k - t, b, f));
            }
            f[i][j][k] = res;
            res
        }

        dfs(0, n - 1, k, b, &mut f)
    }
}
