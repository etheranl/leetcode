// @desc see:https://leetcode.com/problems/choose-k-elements-with-maximum-sum/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn find_max_sum(nums1: Vec<i32>, nums2: Vec<i32>, k: i32) -> Vec<i64> {
        let n = nums1.len();
        let k = k as usize;
        let mut arr: Vec<(i32, usize)> = nums1.iter().enumerate().map(|(i, &x)| (x, i)).collect();
        arr.sort_unstable_by_key(|&(x, _)| x);

        let mut ans = vec![0i64; n];
        let mut pq: BinaryHeap<Reverse<i32>> = BinaryHeap::new();
        let mut s = 0i64;
        let mut j = 0usize;

        for (h, &(x, i)) in arr.iter().enumerate() {
            while j < h && arr[j].0 < x {
                let y = nums2[arr[j].1];
                pq.push(Reverse(y));
                s += y as i64;
                if pq.len() > k {
                    s -= pq.pop().unwrap().0 as i64;
                }
                j += 1;
            }
            ans[i] = s;
        }
        ans
    }
}
