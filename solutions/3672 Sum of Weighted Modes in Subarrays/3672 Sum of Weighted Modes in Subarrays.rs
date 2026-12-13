// @desc see:https://leetcode.com/problems/sum-of-weighted-modes-in-subarrays/description/

use std::cmp::Reverse;
use std::collections::{BinaryHeap, HashMap};

impl Solution {
    pub fn mode_weight(nums: Vec<i32>, k: i32) -> i64 {
        let k = k as usize;
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        let mut pq: BinaryHeap<(i32, Reverse<i32>)> = BinaryHeap::new();

        for &x in &nums[..k] {
            let c = cnt.entry(x).or_insert(0);
            *c += 1;
            pq.push((*c, Reverse(x)));
        }

        let get_mode = |pq: &mut BinaryHeap<(i32, Reverse<i32>)>, cnt: &HashMap<i32, i32>| -> i64 {
            loop {
                let &(freq, Reverse(val)) = pq.peek().unwrap();
                if *cnt.get(&val).unwrap_or(&0) == freq {
                    return freq as i64 * val as i64;
                }
                pq.pop();
            }
        };

        let mut ans = get_mode(&mut pq, &cnt);
        for i in k..nums.len() {
            let x = nums[i];
            let y = nums[i - k];
            let cx = cnt.entry(x).or_insert(0);
            *cx += 1;
            pq.push((*cx, Reverse(x)));

            let cy = cnt.entry(y).or_insert(0);
            *cy -= 1;
            pq.push((*cy, Reverse(y)));

            ans += get_mode(&mut pq, &cnt);
        }
        ans
    }
}
