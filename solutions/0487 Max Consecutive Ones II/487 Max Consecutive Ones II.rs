// @desc see:https://leetcode.com/problems/max-consecutive-ones-ii/description/

use std::collections::VecDeque;

impl Solution {
    pub fn find_max_consecutive_ones(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut res = 0;
        let mut queue: VecDeque<usize> = VecDeque::from(vec![0, 0]);
        for i in 0..n {
            *queue.back_mut().unwrap() += 1;
            if nums[i] == 0 {
                queue.pop_front();
                queue.push_back(0);
            }
            res = res.max(queue.iter().sum());
        }
        res as i32
    }
}
