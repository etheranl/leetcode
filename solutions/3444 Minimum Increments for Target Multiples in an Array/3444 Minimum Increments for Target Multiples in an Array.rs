// @desc see:https://leetcode.com/problems/minimum-increments-for-target-multiples-in-an-array/description/

use std::collections::{BinaryHeap, HashSet};

impl Solution {
    pub fn minimum_increments(nums: Vec<i32>, target: Vec<i32>) -> i32 {
        fn gcd(mut a: i64, mut b: i64) -> i64 {
            while a != 0 {
                let r = b % a;
                b = a;
                a = r;
            }
            b
        }
        fn lcm(a: i64, b: i64) -> i64 {
            a / gcd(a, b) * b
        }

        let m = target.len();
        let mut lcms = vec![1i64; 1 << m];
        for (i, &t) in target.iter().enumerate() {
            let bit = 1 << i;
            let t = t as i64;
            for mask in 0..bit {
                lcms[bit | mask] = lcm(t, lcms[mask]);
            }
        }

        let max_num = *nums.iter().max().unwrap() as i64;
        let max_target = *target.iter().max().unwrap() as i64;
        let max_lcm = (max_num * m as i64).max(max_target);

        let mut candidate_indices = HashSet::new();
        for &l in &lcms[1..] {
            if l > max_lcm {
                continue;
            }
            let mut h: BinaryHeap<(i64, usize)> = BinaryHeap::new();
            for (i, &x) in nums.iter().enumerate() {
                let x = x as i64;
                let op = (l - x % l) % l;
                if h.len() < m {
                    h.push((op, i));
                } else if op < h.peek().unwrap().0 {
                    h.pop();
                    h.push((op, i));
                }
            }
            for (_, i) in h {
                candidate_indices.insert(i);
            }
        }

        let mut f = vec![i64::MAX / 2; 1 << m];
        f[0] = 0;
        for i in candidate_indices {
            let x = nums[i] as i64;
            for j in (1..(1 << m)).rev() {
                let mut sub = j;
                while sub > 0 {
                    let l = lcms[sub];
                    f[j] = f[j].min(f[j ^ sub] + (l - x % l) % l);
                    sub = (sub - 1) & j;
                }
            }
        }
        f[(1 << m) - 1] as i32
    }
}
