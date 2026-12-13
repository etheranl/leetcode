// @desc see:https://leetcode.com/problems/maximize-sum-of-device-ratings/description/

impl Solution {
    pub fn max_ratings(units: Vec<Vec<i32>>) -> i64 {
        if units[0].len() == 1 {
            return units.into_iter().map(|x| x[0] as i64).sum();
        }

        let mut ans = 0i64;
        let mut mn = i32::MAX;
        let mut mn2 = i32::MAX;
        for mut x in units {
            x.sort_unstable();
            ans += x[1] as i64;
            mn2 = mn2.min(x[1]);
            mn = mn.min(x[0]);
        }
        ans - (mn2 - mn) as i64
    }
}
