// @desc see:https://leetcode.com/problems/maximum-team-size-with-overlapping-intervals/description/

impl Solution {
    pub fn maximum_team_size(mut start_time: Vec<i32>, mut end_time: Vec<i32>) -> i32 {
        let intervals: Vec<(i32, i32)> = start_time
            .iter()
            .copied()
            .zip(end_time.iter().copied())
            .collect();
        start_time.sort_unstable();
        end_time.sort_unstable();

        let mut ans = 0usize;
        for (l, r) in intervals {
            let i = end_time.partition_point(|&x| x < l);
            let j = start_time.partition_point(|&x| x <= r);
            ans = ans.max(j.saturating_sub(i));
        }
        ans as i32
    }
}
