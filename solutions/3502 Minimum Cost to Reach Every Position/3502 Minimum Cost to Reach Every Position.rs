// @desc see:https://leetcode.com/problems/minimum-cost-to-reach-every-position/description/

impl Solution {
    pub fn min_costs(cost: Vec<i32>) -> Vec<i32> {
        let mut cost = cost;
        let mut min = i32::MAX;

        for cost in &mut cost {
            if *cost < min {
                min = *cost;
            } else {
                *cost = min;
            }
        }

        cost
    }
}
