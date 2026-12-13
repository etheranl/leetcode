// @desc see:https://leetcode.com/problems/minimum-energy-to-maintain-brightness/description/

impl Solution {
    pub fn min_energy(_n: i32, brightness: i32, mut intervals: Vec<Vec<i32>>) -> i64 {
        if intervals.is_empty() {
            return 0;
        }
        intervals.sort_unstable_by_key(|x| x[0]);
        let mut merged: Vec<[i32; 2]> = vec![[intervals[0][0], intervals[0][1]]];
        for x in intervals.into_iter().skip(1) {
            let last = merged.last_mut().unwrap();
            if last[1] < x[0] {
                merged.push([x[0], x[1]]);
            } else {
                last[1] = last[1].max(x[1]);
            }
        }
        let cost_per_unit = (brightness as i64 + 2) / 3;
        merged
            .into_iter()
            .map(|[start, end]| cost_per_unit * (end - start + 1) as i64)
            .sum()
    }
}
