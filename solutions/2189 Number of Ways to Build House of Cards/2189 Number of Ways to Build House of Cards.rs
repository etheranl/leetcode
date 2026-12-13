// @desc see:https://leetcode.com/problems/number-of-ways-to-build-house-of-cards/description/

impl Solution {
    pub fn house_of_cards(n: i32) -> i32 {
        let n = n as usize;
        let mut f = vec![vec![-1i32; n / 3 + 1]; n + 1];

        fn dfs(n: usize, k: usize, f: &mut [Vec<i32>]) -> i32 {
            let x = 3 * k + 2;
            if x > n {
                return 0;
            }
            if x == n {
                return 1;
            }
            if f[n][k] == -1 {
                f[n][k] = dfs(n - x, k + 1, f) + dfs(n, k + 1, f);
            }
            f[n][k]
        }

        dfs(n, 0, &mut f)
    }
}
