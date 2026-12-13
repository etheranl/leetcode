// @desc see:https://leetcode.com/problems/diet-plan-performance/description/

impl Solution {
    pub fn update(sum: i32, lower: i32, upper: i32, point: &mut i32) {
        if sum < lower {
            *point -= 1;
        }
        if sum > upper {
            *point += 1;
        }
    }
    fn diet_plan_performance(calories: Vec<i32>, k: i32, lower: i32, upper: i32) -> i32 {
        let mut sum = 0;
        let mut point = 0;
        let n = calories.len();
        let k = k as usize;
        for i in 0..k {
            sum += calories[i];
        }
        Self::update(sum, lower, upper, &mut point);
        for i in 0..n - k {
            sum -= calories[i];
            sum += calories[i + k];
            Self::update(sum, lower, upper, &mut point);
        }
        point
    }
}
