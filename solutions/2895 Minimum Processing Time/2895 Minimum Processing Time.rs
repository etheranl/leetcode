// @desc see:https://leetcode.com/problems/minimum-processing-time/description/

impl Solution {
    pub fn min_processing_time(processor_time: Vec<i32>, tasks: Vec<i32>) -> i32 {
        let mut processor_time = processor_time;
        let mut tasks = tasks;

        processor_time.sort_unstable();
        tasks.sort_unstable();

        processor_time
            .iter()
            .zip(tasks.iter().rev().step_by(4))
            .fold(0, |max, (processor_time, task)| {
                u32::max(max, (processor_time + task).cast_unsigned())
            }) as _
    }
}
