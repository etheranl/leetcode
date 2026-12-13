// @desc see:https://leetcode.com/problems/minimum-cost-to-connect-sticks/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn connect_sticks(sticks: Vec<i32>) -> i32 {
        let mut queue: BinaryHeap<Reverse<i32>> = BinaryHeap::new();
        let mut res = 0;
        for stick in sticks {
            queue.push(Reverse(stick));
        }
        while queue.len() > 1 {
            let x = queue.pop().unwrap().0;
            let y = queue.pop().unwrap().0;
            let z = x + y;
            res += z;
            queue.push(Reverse(z));
        }
        res
    }
}
