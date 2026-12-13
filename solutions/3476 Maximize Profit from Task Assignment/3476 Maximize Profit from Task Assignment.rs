// @desc see:https://leetcode.com/problems/maximize-profit-from-task-assignment/description/

use std::collections::{BinaryHeap, HashMap};

impl Solution {
    pub fn max_profit(workers: Vec<i32>, tasks: Vec<Vec<i32>>) -> i64 {
        let mut d: HashMap<i32, BinaryHeap<i32>> = HashMap::new();
        for t in &tasks {
            d.entry(t[0]).or_default().push(t[1]);
        }

        let mut ans = 0i64;
        for skill in &workers {
            if let Some(pq) = d.get_mut(skill)
                && let Some(p) = pq.pop()
            {
                ans += p as i64;
            }
        }

        let mut mx = 0i32;
        for pq in d.values() {
            if let Some(&p) = pq.peek() {
                mx = mx.max(p);
            }
        }
        ans + mx as i64
    }
}
