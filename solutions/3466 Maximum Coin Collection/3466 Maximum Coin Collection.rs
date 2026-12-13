// @desc see:https://leetcode.com/problems/maximum-coin-collection/description/

impl Solution {
    pub fn max_coins(lane1: Vec<i32>, lane2: Vec<i32>) -> i64 {
        let n = lane1.len();
        let mut f = vec![[[i64::MIN; 3]; 2]; n];

        fn dfs(
            i: usize,
            j: usize,
            k: usize,
            lane1: &[i32],
            lane2: &[i32],
            f: &mut [[[i64; 3]; 2]],
        ) -> i64 {
            if i >= lane1.len() {
                return 0;
            }
            if f[i][j][k] != i64::MIN {
                return f[i][j][k];
            }
            let x = if j == 0 {
                lane1[i] as i64
            } else {
                lane2[i] as i64
            };
            let mut ans = x.max(dfs(i + 1, j, k, lane1, lane2, f) + x);
            if k > 0 {
                ans = ans.max(dfs(i + 1, j ^ 1, k - 1, lane1, lane2, f) + x);
                ans = ans.max(dfs(i, j ^ 1, k - 1, lane1, lane2, f));
            }
            f[i][j][k] = ans;
            ans
        }

        let mut ans = i64::MIN;
        for i in 0..n {
            ans = ans.max(dfs(i, 0, 2, &lane1, &lane2, &mut f));
        }
        ans
    }
}
