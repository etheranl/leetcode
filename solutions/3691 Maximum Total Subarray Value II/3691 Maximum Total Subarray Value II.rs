// @desc see:https://leetcode.com/problems/maximum-total-subarray-value-ii/description/

use std::collections::BinaryHeap;

impl Solution {
    pub fn max_total_value(nums: Vec<i32>, k: i32) -> i64 {
        let n = nums.len();
        let max_log = (usize::BITS - n.leading_zeros()) as usize + 1;
        let mut f_max = vec![vec![0i32; max_log]; n];
        let mut f_min = vec![vec![0i32; max_log]; n];
        let mut lg = vec![0usize; n + 1];

        for i in 2..=n {
            lg[i] = lg[i >> 1] + 1;
        }
        for i in 0..n {
            f_max[i][0] = nums[i];
            f_min[i][0] = nums[i];
        }
        for j in 1..max_log {
            let step = 1 << j;
            if step > n {
                break;
            }
            for i in 0..=n - step {
                f_max[i][j] = f_max[i][j - 1].max(f_max[i + (1 << (j - 1))][j - 1]);
                f_min[i][j] = f_min[i][j - 1].min(f_min[i + (1 << (j - 1))][j - 1]);
            }
        }

        let query_val = |l: usize, r: usize| -> i64 {
            let p = lg[r - l + 1];
            let mx = f_max[l][p].max(f_max[r + 1 - (1 << p)][p]);
            let mn = f_min[l][p].min(f_min[r + 1 - (1 << p)][p]);
            mx as i64 - mn as i64
        };

        let mut pq = BinaryHeap::with_capacity(n);
        for l in 0..n {
            pq.push((query_val(l, n - 1), l, n - 1));
        }

        let mut ans = 0i64;
        for _ in 0..k {
            if let Some((val, l, r)) = pq.pop() {
                ans += val;
                if r > l {
                    pq.push((query_val(l, r - 1), l, r - 1));
                }
            }
        }
        ans
    }
}
