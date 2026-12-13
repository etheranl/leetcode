// @desc see:https://leetcode.com/problems/maximum-transactions-without-negative-balance/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn max_transactions(transactions: Vec<i32>) -> i32 {
        let mut pq = BinaryHeap::new();
        let mut ans = transactions.len() as i32;
        let mut s = 0i64;
        for x in transactions {
            s += x as i64;
            pq.push(Reverse(x));
            while s < 0 {
                if let Some(Reverse(y)) = pq.pop() {
                    s -= y as i64;
                    ans -= 1;
                }
            }
        }
        ans
    }
}
