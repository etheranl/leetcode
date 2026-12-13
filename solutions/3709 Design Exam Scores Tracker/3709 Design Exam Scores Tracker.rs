// @desc see:https://leetcode.com/problems/design-exam-scores-tracker/description/

struct ExamTracker {
    times: Vec<i32>,
    pre: Vec<i64>,
}

impl ExamTracker {
    fn new() -> Self {
        Self {
            times: vec![0],
            pre: vec![0],
        }
    }

    fn record(&mut self, time: i32, score: i32) {
        self.times.push(time);
        let last = *self.pre.last().unwrap();
        self.pre.push(last + score as i64);
    }

    fn total_score(&self, start_time: i32, end_time: i32) -> i64 {
        let l = self.times.partition_point(|&t| t < start_time).saturating_sub(1);
        let r = self.times.partition_point(|&t| t <= end_time).saturating_sub(1);
        self.pre[r] - self.pre[l]
    }
}
