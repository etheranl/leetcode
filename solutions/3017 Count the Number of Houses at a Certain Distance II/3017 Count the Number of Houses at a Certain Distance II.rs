// @desc see:https://leetcode.com/problems/count-the-number-of-houses-at-a-certain-distance-ii/description/

impl Solution {
    pub fn count_of_pairs(n: i32, mut x: i32, mut y: i32) -> Vec<i64> {
        if x > y {
            std::mem::swap(&mut x, &mut y);
        }
        let n_us = n as usize;
        let mut diff = vec![0i64; n_us];
        for i in 1..=n {
            diff[0] += 2;
            let d1 = (i - 1).min((i - y).abs() + x) as usize;
            let d2 = (n - i).min((i - x).abs() + 1 + n - y) as usize;
            let d3 = (i - x).abs().min((y - i).abs() + 1) as usize;
            let d4 = ((i - x).abs() + 1).min((y - i).abs()) as usize;
            diff[d1] -= 1;
            diff[d2] -= 1;
            diff[d3] += 1;
            diff[d4] += 1;
            let r = (x - i).max(0) + (i - y).max(0);
            diff[(r + (y - x) / 2) as usize] -= 1;
            diff[(r + (y - x + 1) / 2) as usize] -= 1;
        }
        for i in 1..n_us {
            diff[i] += diff[i - 1];
        }
        diff
    }
}
