// @desc see:https://leetcode.com/problems/split-and-merge-array-transformation/description/

use std::collections::HashSet;

impl Solution {
    pub fn min_split_merge(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let n = nums1.len();
        let to_arr = |nums: &[i32]| -> [i32; 6] {
            let mut t = [0; 6];
            t[..nums.len()].copy_from_slice(nums);
            t
        };

        let start = to_arr(&nums1);
        let target = to_arr(&nums2);
        let mut vis = HashSet::new();
        vis.insert(start);
        let mut q = vec![start];

        let mut ans = 0;
        loop {
            let mut nq = Vec::new();
            for cur in q {
                if cur == target {
                    return ans;
                }
                for l in 0..n {
                    for r in l..n {
                        let mut remain = Vec::with_capacity(n - (r - l + 1));
                        remain.extend_from_slice(&cur[..l]);
                        remain.extend_from_slice(&cur[r + 1..n]);
                        let sub = &cur[l..=r];

                        for pos in 0..=remain.len() {
                            let mut nxt = [0; 6];
                            let mut idx = 0;
                            for &v in &remain[..pos] {
                                nxt[idx] = v;
                                idx += 1;
                            }
                            for &v in sub {
                                nxt[idx] = v;
                                idx += 1;
                            }
                            for &v in &remain[pos..] {
                                nxt[idx] = v;
                                idx += 1;
                            }
                            if vis.insert(nxt) {
                                nq.push(nxt);
                            }
                        }
                    }
                }
            }
            q = nq;
            ans += 1;
        }
    }
}
