// @desc see:https://leetcode.com/problems/minimum-interval-selection-to-cover-target-intervals/description/

impl Solution {
    pub fn min_selection(mut available_intervals: Vec<Vec<i32>>, mut target_intervals: Vec<Vec<i32>>) -> i32 {
        available_intervals.sort_unstable_by_key(|a| a[0]);
        target_intervals.sort_unstable_by_key(|a| a[0]);

        let (mut ans, mut cur, mut i) = (0i32, 0i32, 0usize);
        for t in target_intervals {
            let (l, r) = (t[0], t[1]);
            while cur < r {
                let uncover = l.max(cur);
                let mut nxt = cur;
                while i < available_intervals.len() && available_intervals[i][0] <= uncover {
                    nxt = nxt.max(available_intervals[i][1]);
                    i += 1;
                }
                if nxt < uncover || nxt == cur {
                    return -1;
                }
                cur = nxt;
                ans += 1;
            }
        }
        ans
    }
}
