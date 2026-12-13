// @desc see:https://leetcode.com/problems/power-update-after-k-th-largest-insertion-ii/description/

impl Solution {
    pub fn power_update(nums: Vec<i32>, p: i32, queries: Vec<Vec<i32>>) -> Vec<i32> {
        const MOD: i64 = 1_000_000_007;

        let mut vals = Vec::with_capacity(nums.len() + queries.len());
        vals.extend_from_slice(&nums);
        for q in &queries {
            vals.push(q[0]);
        }
        vals.sort_unstable();
        vals.dedup();

        let m = vals.len();
        let mut bit = vec![0usize; m + 1];
        let add = |bit: &mut [usize], mut idx: usize, delta: usize| {
            while idx <= m {
                bit[idx] += delta;
                idx += idx & idx.wrapping_neg();
            }
        };

        let mut max_bit = 1usize;
        while (max_bit << 1) <= m {
            max_bit <<= 1;
        }

        for &x in &nums {
            let r = vals.binary_search(&x).unwrap() + 1;
            add(&mut bit, r, 1);
        }

        let mod_pow = |base: i64, mut exp: i64| -> i64 {
            let mut res = 1_i64;
            let mut b = base % MOD;
            while exp > 0 {
                if exp & 1 == 1 {
                    res = (res * b) % MOD;
                }
                b = (b * b) % MOD;
                exp >>= 1;
            }
            res
        };

        let mut total = nums.len();
        let mut cur_p = (p as i64).rem_euclid(MOD);
        let mut ans = Vec::with_capacity(queries.len());

        for q in queries {
            let val = q[0];
            let k = q[1] as usize;
            let r = vals.binary_search(&val).unwrap() + 1;
            add(&mut bit, r, 1);
            total += 1;
            let mut rem = total - k + 1;
            let mut idx = 0usize;
            let mut step = max_bit;
            while step > 0 {
                let next = idx + step;
                if next <= m && bit[next] < rem {
                    idx = next;
                    rem -= bit[next];
                }
                step >>= 1;
            }
            cur_p = mod_pow(cur_p, vals[idx] as i64);
            ans.push(cur_p as i32);
        }
        ans
    }
}
