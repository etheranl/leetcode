// @desc see:https://leetcode.com/problems/minimum-initial-energy-to-finish-tasks/description/

impl Solution {
    pub fn minimum_effort(tasks: Vec<Vec<i32>>) -> i32 {
        let mut tasks = tasks
            .into_iter()
            .map(|task| <(_, _)>::from(<[_; 2]>::try_from(task).ok().unwrap()))
            .collect::<Box<_>>();

        tasks.sort_unstable_by_key(|(actual, minimum)| actual - minimum);

        let mut energy = 0;
        let mut result = 0;

        for &(actual, minimum) in &*tasks {
            if energy < minimum {
                result += minimum - energy;
                energy = minimum;
            }

            energy -= actual;
        }

        result
    }
}
