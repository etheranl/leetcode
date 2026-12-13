// @desc see:https://leetcode.com/problems/maximum-xor-score-subarray-queries/description/

impl Solution {
    pub fn maximum_subarray_xor(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = nums.len();
        let mut f = vec![vec![0i32; n]; n];
        let mut g = vec![vec![0i32; n]; n];
        for i in (0..n).rev() {
            f[i][i] = nums[i];
            g[i][i] = nums[i];
            for j in (i + 1)..n {
                f[i][j] = f[i][j - 1] ^ f[i + 1][j];
                g[i][j] = f[i][j].max(g[i][j - 1]).max(g[i + 1][j]);
            }
        }
        queries
            .into_iter()
            .map(|q| g[q[0] as usize][q[1] as usize])
            .collect()
    }
}
