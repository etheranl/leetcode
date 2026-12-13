// @desc see:https://leetcode.com/problems/maximum-number-of-people-that-can-be-caught-in-tag/description/

impl Solution {
    pub fn catch_maximum_amountof_people(team: Vec<i32>, dist: i32) -> i32 {
        let n = team.len();
        let dist = dist as isize;
        let mut j = 0usize;
        let mut ans = 0;
        for (i, &t) in team.iter().enumerate() {
            if t == 1 {
                let ii = i as isize;
                while j < n && (team[j] == 1 || ii - j as isize > dist) {
                    j += 1;
                }
                if j < n && (ii - j as isize).abs() <= dist {
                    ans += 1;
                    j += 1;
                }
            }
        }
        ans
    }
}
