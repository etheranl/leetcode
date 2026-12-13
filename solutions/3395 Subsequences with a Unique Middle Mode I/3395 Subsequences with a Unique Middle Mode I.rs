// @desc see:https://leetcode.com/problems/subsequences-with-a-unique-middle-mode-i/description/

use std::collections::HashMap;

impl Solution {
    pub fn subsequences_with_middle_mode(nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let comb2 = |num: i64| -> i64 { num * (num - 1) / 2 };

        let n = nums.len() as i64;
        let mut ans = n * (n - 1) * (n - 2) * (n - 3) * (n - 4) / 120;
        let mut suf: HashMap<i32, i64> = HashMap::new();
        for &num in &nums {
            *suf.entry(num).or_insert(0) += 1;
        }
        let mut pre: HashMap<i32, i64> = HashMap::with_capacity(suf.len());

        let mut cp = 0i64;
        let mut cs = 0i64;
        let mut ps = 0i64;
        let mut p2s = 0i64;
        let mut ps2 = 0i64;

        for &c in suf.values() {
            cs += comb2(c);
        }

        for (left_u, &x) in nums[..nums.len() - 2].iter().enumerate() {
            let left = left_u as i64;
            let sx = {
                let e = suf.get_mut(&x).unwrap();
                *e -= 1;
                *e
            };
            let px = pre.get(&x).copied().unwrap_or(0);

            cs -= sx;
            ps -= px;
            p2s -= px * px;
            ps2 -= (sx * 2 + 1) * px;

            let right = n - 1 - left;
            ans -= comb2(left - px) * comb2(right - sx);
            ans -= (cp - comb2(px)) * sx * (right - sx);
            ans -= (cs - comb2(sx)) * px * (left - px);
            ans -= ((ps - px * sx) * (right - sx) - (ps2 - px * sx * sx)) * px;
            ans -= ((ps - px * sx) * (left - px) - (p2s - px * px * sx)) * sx;

            cp += px;
            ps += sx;
            ps2 += sx * sx;
            p2s += (px * 2 + 1) * sx;

            *pre.entry(x).or_insert(0) += 1;
        }

        (((ans % MOD) + MOD) % MOD) as i32
    }
}
