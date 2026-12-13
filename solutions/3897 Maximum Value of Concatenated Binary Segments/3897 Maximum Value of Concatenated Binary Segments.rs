// @desc see:https://leetcode.com/problems/maximum-value-of-concatenated-binary-segments/description/

impl Solution {
    pub fn max_value(nums1: Vec<i32>, nums0: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut pairs: Vec<(i32, i32)> = nums1.into_iter().zip(nums0).collect();
        let b: usize = pairs.iter().map(|&(x, y)| (x + y) as usize).sum();
        if b == 0 {
            return 0;
        }

        let group = |p: (i32, i32)| -> u8 {
            if p.1 == 0 {
                0
            } else if p.0 > 0 {
                1
            } else {
                2
            }
        };

        pairs.sort_unstable_by(|&a, &b| {
            let g1 = group(a);
            let g2 = group(b);
            g1.cmp(&g2).then_with(|| match g1 {
                0 => b.0.cmp(&a.0),
                1 => b.0.cmp(&a.0).then(a.1.cmp(&b.1)),
                _ => a.1.cmp(&b.1),
            })
        });

        let mut pow2 = vec![1_i64; b];
        for i in 1..b {
            pow2[i] = (pow2[i - 1] * 2) % MOD;
        }

        let mut ans = 0_i64;
        let mut idx = b;
        for (cnt1, cnt0) in pairs {
            for _ in 0..cnt1 {
                idx -= 1;
                ans = (ans + pow2[idx]) % MOD;
            }
            idx -= cnt0 as usize;
        }
        ans as i32
    }
}
