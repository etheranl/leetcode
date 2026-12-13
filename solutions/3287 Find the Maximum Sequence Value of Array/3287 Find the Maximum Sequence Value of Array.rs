// @desc see:https://leetcode.com/problems/find-the-maximum-sequence-value-of-array/description/

impl Solution {
    pub fn max_value(nums: Vec<i32>, k: i32) -> i32 {
        let m = 1usize << 7;
        let n = nums.len();
        let k = k as usize;

        let mut f = vec![vec![vec![false; m]; k + 2]; n + 1];
        f[0][0][0] = true;
        for i in 0..n {
            let v = nums[i] as usize;
            for j in 0..=k {
                for x in 0..m {
                    if f[i][j][x] {
                        f[i + 1][j][x] = true;
                        f[i + 1][j + 1][x | v] = true;
                    }
                }
            }
        }

        let mut g = vec![vec![vec![false; m]; k + 2]; n + 1];
        g[n][0][0] = true;
        for i in (1..=n).rev() {
            let v = nums[i - 1] as usize;
            for j in 0..=k {
                for y in 0..m {
                    if g[i][j][y] {
                        g[i - 1][j][y] = true;
                        g[i - 1][j + 1][y | v] = true;
                    }
                }
            }
        }

        let mut ans = 0usize;
        for i in k..=(n - k) {
            for x in 0..m {
                if f[i][k][x] {
                    for y in 0..m {
                        if g[i][k][y] {
                            ans = ans.max(x ^ y);
                        }
                    }
                }
            }
        }
        ans as i32
    }
}
