// @desc see:https://leetcode.com/problems/minimize-connected-groups-by-inserting-interval/description/

impl Solution {
    pub fn min_connected_groups(mut intervals: Vec<Vec<i32>>, k: i32) -> i32 {
        intervals.sort_unstable_by_key(|v| v[0]);
        let mut merged: Vec<[i32; 2]> = Vec::new();
        for interval in intervals {
            let (s, e) = (interval[0], interval[1]);
            if let Some(last) = merged.last_mut() {
                if last[1] >= s {
                    last[1] = last[1].max(e);
                    continue;
                }
            }
            merged.push([s, e]);
        }

        let k = k as i64;
        let mut ans = merged.len();
        for (i, &[_, end]) in merged.iter().enumerate() {
            let limit = end as i64 + k + 1;
            let j = merged.partition_point(|m| (m[0] as i64) < limit);
            ans = ans.min(merged.len() - (j - i - 1));
        }
        ans as i32
    }
}
