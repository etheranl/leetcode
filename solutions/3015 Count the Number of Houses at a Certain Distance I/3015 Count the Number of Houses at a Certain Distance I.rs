// @desc see:https://leetcode.com/problems/count-the-number-of-houses-at-a-certain-distance-i/description/

impl Solution {
    pub fn count_of_pairs(n: i32, x: i32, y: i32) -> Vec<i32> {
        let n_us = n as usize;
        let mut ans = vec![0; n_us];
        let x = x - 1;
        let y = y - 1;
        for i in 0..n {
            for j in (i + 1)..n {
                let a = j - i;
                let b = (x - i).abs() + (y - j).abs() + 1;
                let c = (x - j).abs() + (y - i).abs() + 1;
                let d = a.min(b).min(c) as usize;
                ans[d - 1] += 2;
            }
        }
        ans
    }
}
