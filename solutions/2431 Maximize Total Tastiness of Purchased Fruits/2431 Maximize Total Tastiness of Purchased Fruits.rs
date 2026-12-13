// @desc see:https://leetcode.com/problems/maximize-total-tastiness-of-purchased-fruits/description/

impl Solution {
    pub fn max_tastiness(
        price: Vec<i32>,
        tastiness: Vec<i32>,
        max_amount: i32,
        max_coupons: i32,
    ) -> i32 {
        let n = price.len();
        let ma = max_amount as usize;
        let mc = max_coupons as usize;
        let mut f = vec![vec![vec![-1i32; mc + 1]; ma + 1]; n + 1];

        fn dfs(
            i: usize,
            j: usize,
            k: usize,
            price: &[i32],
            tastiness: &[i32],
            f: &mut [Vec<Vec<i32>>],
        ) -> i32 {
            if i == price.len() {
                return 0;
            }
            if f[i][j][k] != -1 {
                return f[i][j][k];
            }
            let mut ans = dfs(i + 1, j, k, price, tastiness, f);
            let p = price[i] as usize;
            if j >= p {
                ans = ans.max(dfs(i + 1, j - p, k, price, tastiness, f) + tastiness[i]);
            }
            if j >= p / 2 && k > 0 {
                ans = ans.max(dfs(i + 1, j - p / 2, k - 1, price, tastiness, f) + tastiness[i]);
            }
            f[i][j][k] = ans;
            ans
        }

        dfs(0, ma, mc, &price, &tastiness, &mut f)
    }
}
