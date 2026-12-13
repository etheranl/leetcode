// @desc see:https://leetcode.com/problems/maximize-meeting-earnings-with-idle-gaps/description/

impl Solution {
    pub fn max_earnings(mut meetings: Vec<Vec<i32>>) -> i64 {
        let n = meetings.len();
        meetings.sort_unstable_by_key(|m| m[1]);

        let mut pre_max = vec![-1_i64 << 60; n + 1];
        let mut ans = 0_i64;

        for i in 0..n {
            let start = meetings[i][0];
            let end = meetings[i][1];
            let revenue = meetings[i][2];

            let mut val = revenue as i64;
            if start >= meetings[0][1] {
                let j = meetings[..i].partition_point(|m| m[1] <= start);
                val += pre_max[j] + start as i64;
            }

            ans = ans.max(val);
            pre_max[i + 1] = pre_max[i].max(val - end as i64);
        }

        ans
    }
}
