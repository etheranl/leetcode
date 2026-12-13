// @desc see:https://leetcode.com/problems/employee-free-time/description/

#[derive(PartialEq, Eq, Clone, Debug)]
pub struct Interval {
    pub start: i32,
    pub end: i32,
}

impl Interval {
    #[inline]
    pub fn new(start: i32, end: i32) -> Self {
        Interval { start, end }
    }
}

impl Solution {
    pub fn employee_free_time(schedule: Vec<Vec<Interval>>) -> Vec<Interval> {
        let mut intervals: Vec<Interval> = schedule.into_iter().flatten().collect();
        if intervals.is_empty() {
            return Vec::new();
        }
        intervals.sort_unstable_by_key(|iv| (iv.start, iv.end));

        let mut merged = Vec::with_capacity(intervals.len());
        merged.push(intervals[0].clone());
        for cur in intervals.into_iter().skip(1) {
            let last = merged.last_mut().unwrap();
            if last.end < cur.start {
                merged.push(cur);
            } else if cur.end > last.end {
                last.end = cur.end;
            }
        }

        merged
            .windows(2)
            .map(|w| Interval::new(w[0].end, w[1].start))
            .collect()
    }
}
