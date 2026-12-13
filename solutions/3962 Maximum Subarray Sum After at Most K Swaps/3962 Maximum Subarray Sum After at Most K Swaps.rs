// @desc see:https://leetcode.com/problems/maximum-subarray-sum-after-at-most-k-swaps/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn max_sum(nums: Vec<i32>, k: i32) -> i64 {
        let n = nums.len();
        let k_us = k as usize;
        let mut neg_cnt = 0usize;
        let mut max_val = i64::MIN;
        let mut pos_sum = 0i64;
        for &x in &nums {
            let x = x as i64;
            if x < 0 {
                neg_cnt += 1;
            } else {
                pos_sum += x;
            }
            max_val = max_val.max(x);
        }
        if neg_cnt == n {
            return max_val;
        }
        if neg_cnt <= k_us {
            return pos_sum;
        }

        let mut prefix = vec![0i64; n + 1];
        for (i, &x) in nums.iter().enumerate() {
            prefix[i + 1] = prefix[i] + x as i64;
        }

        fn update(heap: &mut BinaryHeap<Reverse<i64>>, total: i64, x: i64, k: usize) -> i64 {
            if k == 0 {
                return total;
            }
            if heap.len() < k {
                heap.push(Reverse(x));
                return total + x;
            }
            if let Some(&Reverse(top)) = heap.peek()
                && x > top
            {
                heap.pop();
                heap.push(Reverse(x));
                return total + x - top;
            }
            total
        }

        let mut result = 0i64;
        let mut dp = vec![0i64; n];
        for i in 0..n {
            let mut neg_heap = BinaryHeap::new();
            let mut total1 = 0i64;
            for j in i..n {
                if nums[j] < 0 {
                    total1 = update(&mut neg_heap, total1, -(nums[j] as i64), k_us);
                }
                dp[j] = total1;
            }
            let mut pos_heap = BinaryHeap::new();
            let mut total2 = 0i64;
            for &x in &nums[..i] {
                if x >= 0 {
                    total2 = update(&mut pos_heap, total2, x as i64, k_us);
                }
            }
            for j in (i..n).rev() {
                let cand = (prefix[j + 1] - prefix[i]) + dp[j] + total2;
                result = result.max(cand);
                if nums[j] >= 0 {
                    total2 = update(&mut pos_heap, total2, nums[j] as i64, k_us);
                    result = result.max(total2);
                }
            }
        }
        result
    }
}
