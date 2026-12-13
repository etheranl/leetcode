// @desc see:https://leetcode.com/problems/maximum-area-of-two-non-overlapping-square-submatrices/description/

impl Solution {
    fn calc(mat: &[Vec<i32>]) -> i32 {
        let (m, n) = (mat.len(), mat[0].len());
        let mut f = vec![vec![0i32; n + 1]; m + 1];
        let mut g = vec![0i32; m + 1];
        let mut suf = vec![0i32; m + 1];

        for i in (1..m).rev() {
            for j in (0..n).rev() {
                if mat[i][j] != 0 {
                    f[i][j] = f[i + 1][j].min(f[i][j + 1]).min(f[i + 1][j + 1]) + 1;
                    g[i] = g[i].max(f[i][j]);
                }
            }
            suf[i] = suf[i + 1].max(g[i]);
        }

        let mut f = vec![vec![0i32; n + 1]; m + 1];
        let mut g = vec![0i32; m + 1];
        let mut pre = vec![0i32; m + 1];

        for i in 1..=m {
            for j in 1..=n {
                if mat[i - 1][j - 1] != 0 {
                    f[i][j] = f[i - 1][j].min(f[i][j - 1]).min(f[i - 1][j - 1]) + 1;
                    g[i] = g[i].max(f[i][j]);
                }
            }
            pre[i] = pre[i - 1].max(g[i]);
        }

        let mut ans = 0;
        for i in 1..m {
            let t = pre[i].min(suf[i]);
            ans = ans.max(t * t);
        }
        ans
    }

    fn transpose(mat: &[Vec<i32>]) -> Vec<Vec<i32>> {
        let (m, n) = (mat.len(), mat[0].len());
        let mut ans = vec![vec![0; m]; n];
        for i in 0..m {
            for j in 0..n {
                ans[j][i] = mat[i][j];
            }
        }
        ans
    }

    pub fn max_area(mat: Vec<Vec<i32>>) -> i32 {
        Self::calc(&mat).max(Self::calc(&Self::transpose(&mat)))
    }
}
