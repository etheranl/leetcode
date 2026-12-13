// @desc see:https://leetcode.com/problems/maximum-and-minimum-sums-of-at-most-size-k-subarrays/description/

use std::collections::VecDeque;

impl Solution {
    pub fn min_max_subarray_sum(nums: Vec<i32>, k: i32) -> i64 {
        struct Item {
            idx: usize,
            num: i64,
            shares: i64,
        }

        let k = k as usize;
        let mut total = 0i64;
        let mut window_max = 0i64;
        let mut window_min = 0i64;
        let mut max_stack: VecDeque<Item> = VecDeque::new();
        let mut min_stack: VecDeque<Item> = VecDeque::new();

        for (end, &val) in nums.iter().enumerate() {
            let start = end.saturating_sub(k - 1);
            if start > 0 {
                max_stack[0].shares -= 1;
                window_max -= max_stack[0].num;
                if max_stack[0].idx < start {
                    max_stack.pop_front();
                }

                min_stack[0].shares -= 1;
                window_min -= min_stack[0].num;
                if min_stack[0].idx < start {
                    min_stack.pop_front();
                }
            }

            let num = val as i64;
            let mut max_shares = 1i64;
            window_max += num;
            while let Some(prev) = max_stack.back() {
                if prev.num > num {
                    break;
                }
                let prev = max_stack.pop_back().unwrap();
                max_shares += prev.shares;
                window_max += (num - prev.num) * prev.shares;
            }
            max_stack.push_back(Item {
                idx: end,
                num,
                shares: max_shares,
            });

            let mut min_shares = 1i64;
            window_min += num;
            while let Some(prev) = min_stack.back() {
                if prev.num < num {
                    break;
                }
                let prev = min_stack.pop_back().unwrap();
                min_shares += prev.shares;
                window_min += (num - prev.num) * prev.shares;
            }
            min_stack.push_back(Item {
                idx: end,
                num,
                shares: min_shares,
            });

            total += window_max + window_min;
        }
        total
    }
}
