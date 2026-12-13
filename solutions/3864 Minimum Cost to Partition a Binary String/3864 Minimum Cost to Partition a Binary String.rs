// @desc see:https://leetcode.com/problems/minimum-cost-to-partition-a-binary-string/description/

impl Solution {
    pub fn min_cost(s: String, enc_cost: i32, flat_cost: i32) -> i64 {
        let n = s.len();
        let mut pre = vec![0i64; n + 1];
        for (i, &b) in s.as_bytes().iter().enumerate() {
            pre[i + 1] = pre[i] + (b - b'0') as i64;
        }

        fn dfs(l: usize, r: usize, pre: &[i64], enc: i64, flat: i64) -> i64 {
            let x = pre[r] - pre[l];
            let mut res = if x != 0 {
                (r - l) as i64 * x * enc
            } else {
                flat
            };
            if (r - l) % 2 == 0 {
                let m = (l + r) / 2;
                res = res.min(dfs(l, m, pre, enc, flat) + dfs(m, r, pre, enc, flat));
            }
            res
        }

        dfs(0, n, &pre, enc_cost as i64, flat_cost as i64)
    }
}
