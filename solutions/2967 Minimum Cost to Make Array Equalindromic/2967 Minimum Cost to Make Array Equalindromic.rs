// @desc see:https://leetcode.com/problems/minimum-cost-to-make-array-equalindromic/description/

impl Solution {
    pub fn minimum_cost(mut nums: Vec<i32>) -> i64 {
        use std::sync::OnceLock;

        static PS: OnceLock<Vec<i64>> = OnceLock::new();
        let ps = PS.get_or_init(|| {
            let mut ps_local = Vec::with_capacity(2 * 100_000);
            for i in 1..=100_000 {
                let s = i.to_string();
                let rev: String = s.chars().rev().collect();
                ps_local.push(format!("{}{}", s, rev).parse::<i64>().unwrap());
                let rev_odd: String = s[0..s.len() - 1].chars().rev().collect();
                ps_local.push(format!("{}{}", s, rev_odd).parse::<i64>().unwrap());
            }
            ps_local.sort_unstable();
            ps_local
        });

        nums.sort_unstable();
        let mid = nums[nums.len() / 2] as i64;
        let i = ps.partition_point(|&x| x < mid);
        let cost = |x: i64| -> i64 { nums.iter().map(|&v| (v as i64 - x).abs()).sum() };

        let mut ans = i64::MAX;
        for j in i.saturating_sub(1)..=(i + 1).min(ps.len() - 1) {
            ans = ans.min(cost(ps[j]));
        }
        ans
    }
}
