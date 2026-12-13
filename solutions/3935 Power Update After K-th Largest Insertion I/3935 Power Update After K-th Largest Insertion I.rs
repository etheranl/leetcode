// @desc see:https://leetcode.com/problems/power-update-after-k-th-largest-insertion-i/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn power_update(nums: Vec<i32>, p: i32, queries: Vec<Vec<i32>>) -> Vec<i32> {
        const MOD: i64 = 1_000_000_007;

        fn add_count(map: &mut BTreeMap<i32, i32>, x: i32, delta: i32) {
            let entry = map.entry(x).or_insert(0);
            *entry += delta;
            if *entry == 0 {
                map.remove(&x);
            }
        }

        fn qpow(mut a: i64, mut b: i64) -> i64 {
            let mut ans = 1i64;
            a %= MOD;
            while b > 0 {
                if b & 1 == 1 {
                    ans = ans * a % MOD;
                }
                a = a * a % MOD;
                b >>= 1;
            }
            ans
        }

        let mut left: BTreeMap<i32, i32> = BTreeMap::new();
        let mut right: BTreeMap<i32, i32> = BTreeMap::new();
        let mut sz2 = nums.len();
        for x in nums {
            add_count(&mut right, x, 1);
        }

        let mut cur_p = p as i64;
        let mut ans = Vec::with_capacity(queries.len());
        for q in queries {
            let val = q[0];
            let k = q[1] as usize;

            add_count(&mut right, val, 1);
            sz2 += 1;

            let min_r = *right.keys().next().unwrap();
            add_count(&mut right, min_r, -1);
            sz2 -= 1;
            add_count(&mut left, min_r, 1);

            while sz2 < k {
                let max_l = *left.keys().next_back().unwrap();
                add_count(&mut left, max_l, -1);
                add_count(&mut right, max_l, 1);
                sz2 += 1;
            }

            while sz2 > k {
                let min_r = *right.keys().next().unwrap();
                add_count(&mut right, min_r, -1);
                sz2 -= 1;
                add_count(&mut left, min_r, 1);
            }

            let x = *right.keys().next().unwrap() as i64;
            cur_p = qpow(cur_p, x);
            ans.push(cur_p as i32);
        }
        ans
    }
}
