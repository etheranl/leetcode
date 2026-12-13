// @desc see:https://leetcode.com/problems/filter-occupied-intervals/description/

impl Solution {
    pub fn filter_occupied_intervals(
        mut occupied_intervals: Vec<Vec<i32>>,
        free_start: i32,
        free_end: i32,
    ) -> Vec<Vec<i32>> {
        if occupied_intervals.is_empty() {
            return Vec::new();
        }
        occupied_intervals.sort_unstable_by_key(|v| v[0]);

        let mut busy: Vec<[i32; 2]> = vec![[occupied_intervals[0][0], occupied_intervals[0][1]]];
        for cur in occupied_intervals.into_iter().skip(1) {
            let last = busy.last_mut().unwrap();
            if last[1] + 1 < cur[0] {
                busy.push([cur[0], cur[1]]);
            } else {
                last[1] = last[1].max(cur[1]);
            }
        }

        let mut ans = Vec::new();
        for [s, e] in busy {
            if e < free_start || s > free_end {
                ans.push(vec![s, e]);
            } else {
                if s < free_start {
                    ans.push(vec![s, free_start - 1]);
                }
                if e > free_end {
                    ans.push(vec![free_end + 1, e]);
                }
            }
        }
        ans
    }
}
