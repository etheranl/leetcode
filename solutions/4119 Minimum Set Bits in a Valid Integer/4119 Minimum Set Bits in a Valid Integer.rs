// @desc see:https://leetcode.com/problems/minimum-set-bits-in-a-valid-integer/description/

impl Solution {
    pub fn min_set_bits(mut nums: Vec<i32>, k: i32) -> i32 {
        let k = k as usize;
        let max_val = *nums.iter().max().unwrap_or(&0) as u32;
        let w = (32 - max_val.leading_zeros()) as usize;
        let size = 1usize << w;
        let mut f = vec![false; size];
        let mut bottom = 0usize;
        let mut right_and = -1i32;

        for r in 0..nums.len() {
            right_and &= nums[r];
            if r + 1 < k {
                continue;
            }
            let l = r + 1 - k;
            if bottom < l {
                for i in (l..r).rev() {
                    nums[i] &= nums[i + 1];
                }
                bottom = r;
                right_and = -1;
            }
            f[(nums[l] & right_and) as usize] = true;
        }

        for i in 0..w {
            let mut s = 0usize;
            while s < size {
                s |= 1 << i;
                f[s] = f[s] || f[s ^ (1 << i)];
                s += 1;
            }
        }

        let mut mx = -1i32;
        for (z, &has_subset) in f.iter().enumerate() {
            if !has_subset {
                mx = mx.max(z.count_ones() as i32);
            }
        }

        if mx < 0 {
            -1
        } else {
            w as i32 - mx
        }
    }
}
