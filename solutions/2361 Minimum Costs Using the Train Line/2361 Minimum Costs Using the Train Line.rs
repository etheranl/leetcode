// @desc see:https://leetcode.com/problems/minimum-costs-using-the-train-line/description/

impl Solution {
    pub fn minimum_costs(regular: Vec<i32>, express: Vec<i32>, express_cost: i32) -> Vec<i64> {
        let n = regular.len();
        let mut f = vec![0i64; n + 1];
        let mut g = vec![0i64; n + 1];
        g[0] = i64::MAX / 2;
        let ec = express_cost as i64;
        let mut cost = vec![0i64; n];
        for i in 1..=n {
            let a = regular[i - 1] as i64;
            let b = express[i - 1] as i64;
            f[i] = (f[i - 1] + a).min(g[i - 1] + a);
            g[i] = (f[i - 1] + ec + b).min(g[i - 1] + b);
            cost[i - 1] = f[i].min(g[i]);
        }
        cost
    }
}
