// @desc see:https://leetcode.com/problems/maximize-points-after-choosing-k-tasks/description/

impl Solution {
    pub fn max_points(technique1: Vec<i32>, technique2: Vec<i32>, k: i32) -> i64 {
        let n = technique1.len();
        let mut idx: Vec<usize> = (0..n).collect();
        idx.sort_unstable_by_key(|&i| {
            std::cmp::Reverse(technique1[i] as i64 - technique2[i] as i64)
        });

        let mut ans: i64 = technique2.iter().map(|&x| x as i64).sum();
        let k = k as usize;
        for &i in &idx[..k] {
            ans += technique1[i] as i64 - technique2[i] as i64;
        }
        for &i in &idx[k..] {
            if technique1[i] >= technique2[i] {
                ans += technique1[i] as i64 - technique2[i] as i64;
            }
        }
        ans
    }
}
