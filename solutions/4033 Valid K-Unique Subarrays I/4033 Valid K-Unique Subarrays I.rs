// @desc see:https://leetcode.com/problems/valid-k-unique-subarrays-i/description/

use std::collections::HashMap;

impl Solution {
    pub fn valid_subarrays(nums: Vec<i32>, k: i32, queries: Vec<Vec<i32>>) -> Vec<bool> {
        let n = nums.len();
        let mut seed: u64 = 0x9e37_79b9_7f4a_7c15;
        let mut next_u64 = || -> u64 {
            seed ^= seed << 13;
            seed ^= seed >> 7;
            seed ^= seed << 17;
            seed
        };

        let mut sum = vec![0_u64; n + 1];
        let mut hash: HashMap<i32, u64> = HashMap::new();
        for (i, &x) in nums.iter().enumerate() {
            let h = *hash.entry(x).or_insert_with(&mut next_u64);
            sum[i + 1] = sum[i] ^ h;
        }

        let calc_left = |target: usize| -> Vec<usize> {
            let mut lefts = vec![0usize; n];
            let mut cnt: HashMap<i32, usize> = HashMap::new();
            let mut l = 0usize;
            for (i, &x) in nums.iter().enumerate() {
                *cnt.entry(x).or_insert(0) += 1;
                while cnt.len() >= target && l <= i {
                    let v = nums[l];
                    if let Some(c) = cnt.get_mut(&v) {
                        if *c > 1 {
                            *c -= 1;
                        } else {
                            cnt.remove(&v);
                        }
                    }
                    l += 1;
                }
                lefts[i] = l;
            }
            lefts
        };

        let k = k as usize;
        let l1 = calc_left(k + 1);
        let l2 = calc_left(k);

        queries
            .into_iter()
            .map(|q| {
                let l = q[0] as usize;
                let r = q[1] as usize;
                sum[r + 1] == sum[l] && l1[r] <= l && l < l2[r]
            })
            .collect()
    }
}
