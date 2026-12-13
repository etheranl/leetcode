// @desc see:https://leetcode.com/problems/minimum-operations-to-make-every-element-palindromic/description/

use std::sync::OnceLock;

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i64 {
        static PALINDROMES: OnceLock<[Vec<i64>; 2]> = OnceLock::new();
        let ps = PALINDROMES.get_or_init(|| {
            let mut ps = [Vec::new(), Vec::new()];
            for i in 1_i64..=100_000 {
                let s = i.to_string();
                let t1: String = s.chars().rev().collect();
                let t2: String = s[..s.len() - 1].chars().rev().collect();
                let x: i64 = format!("{s}{t1}").parse().unwrap();
                ps[(x & 1) as usize].push(x);
                let y: i64 = format!("{s}{t2}").parse().unwrap();
                ps[(y & 1) as usize].push(y);
            }
            ps[0].sort_unstable();
            ps[1].sort_unstable();
            ps
        });

        let mut ans = 0_i64;
        for x in nums {
            let x = x as i64;
            let p = &ps[(x & 1) as usize];
            let i = p.partition_point(|&v| v < x);
            let mut t = i64::MAX;
            if i < p.len() {
                t = p[i] - x;
            }
            if i > 0 {
                t = t.min(x - p[i - 1]);
            }
            ans += t / 2;
        }
        ans
    }
}
