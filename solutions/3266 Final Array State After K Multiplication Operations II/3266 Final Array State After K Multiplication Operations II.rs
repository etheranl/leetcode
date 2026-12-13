// @desc see:https://leetcode.com/problems/final-array-state-after-k-multiplication-operations-ii/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn get_final_state(mut nums: Vec<i32>, k: i32, multiplier: i32) -> Vec<i32> {
        if multiplier == 1 {
            return nums;
        }
        const MOD: i64 = 1_000_000_007;

        fn mod_pow(mut a: i64, mut e: i64) -> i64 {
            let mut res = 1i64;
            a %= MOD;
            while e > 0 {
                if e & 1 == 1 {
                    res = res * a % MOD;
                }
                a = a * a % MOD;
                e >>= 1;
            }
            res
        }

        let n = nums.len();
        let m = *nums.iter().max().unwrap() as i64;
        let mul = multiplier as i64;
        let mut k = k as usize;

        let mut pq: BinaryHeap<Reverse<(i64, usize)>> = nums
            .iter()
            .enumerate()
            .map(|(i, &x)| Reverse((x as i64, i)))
            .collect();

        while k > 0 && pq.peek().unwrap().0.0 < m {
            let Reverse((x, i)) = pq.pop().unwrap();
            pq.push(Reverse((x * mul, i)));
            k -= 1;
        }

        for i in 0..n {
            let Reverse((x, j)) = pq.pop().unwrap();
            let power = k / n + if i < k % n { 1 } else { 0 };
            nums[j] = ((x % MOD) * mod_pow(mul, power as i64) % MOD) as i32;
        }
        nums
    }
}
