// @desc see:https://leetcode.com/problems/subsequence-sum-after-capping-elements/description/

impl Solution {
    pub fn subsequence_sum_after_capping(mut nums: Vec<i32>, k: i32) -> Vec<bool> {
        nums.sort_unstable();
        let n = nums.len();
        let k = k as usize;
        let words = k / 64 + 1;
        let mut f = vec![0u64; words];
        f[0] = 1;

        let last_mask = if k % 64 == 63 {
            u64::MAX
        } else {
            (1u64 << (k % 64 + 1)) - 1
        };

        let mut ans = vec![false; n];
        let mut i = 0;

        for x in 1..=n {
            while i < n && nums[i] as usize == x {
                let shift = nums[i] as usize;
                if shift <= k {
                    let word_shift = shift / 64;
                    let bit_shift = shift % 64;
                    for w in (word_shift..words).rev() {
                        let mut val = f[w - word_shift] << bit_shift;
                        if bit_shift > 0 && w > word_shift {
                            val |= f[w - word_shift - 1] >> (64 - bit_shift);
                        }
                        f[w] |= val;
                    }
                    f[words - 1] &= last_mask;
                }
                i += 1;
            }

            let max_j = (n - i).min(k / x);
            for j in 0..=max_j {
                let rem = k - j * x;
                if (f[rem / 64] >> (rem % 64)) & 1 == 1 {
                    ans[x - 1] = true;
                    break;
                }
            }
        }

        ans
    }
}
