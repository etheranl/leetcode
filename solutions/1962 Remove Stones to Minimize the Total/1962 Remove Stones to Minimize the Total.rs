// @desc see:https://leetcode.com/problems/remove-stones-to-minimize-the-total/description/

use std::collections::BinaryHeap;

impl Solution {
    pub fn min_stone_sum(piles: Vec<i32>, k: i32) -> i32 {
        let mut queue = BinaryHeap::from(piles);

        for _ in 0..k {
            let num = &mut *queue.peek_mut().unwrap();

            *num = (*num + 1) / 2;
        }

        queue.iter().sum()
    }
}
