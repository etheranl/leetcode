// @desc see:https://leetcode.com/problems/maximum-total-reward-using-operations-ii/description/

impl Solution {
    pub fn max_total_reward(mut reward_values: Vec<i32>) -> i32 {
        reward_values.sort_unstable();
        reward_values.dedup();
        let m = *reward_values.last().unwrap() as usize;
        let words = (m + 63) / 64;
        let mut f = vec![0u64; words];
        f[0] = 1;

        for &val in &reward_values {
            let v = val as usize;
            if v == m {
                break;
            }
            let word_shift = v / 64;
            let bit_shift = v % 64;
            for i in (0..=word_shift).rev() {
                let src = if i < word_shift {
                    f[i]
                } else if bit_shift > 0 {
                    f[i] & ((1u64 << bit_shift) - 1)
                } else {
                    continue;
                };
                if src == 0 {
                    continue;
                }
                let dst = i + word_shift;
                if dst < words {
                    f[dst] |= src << bit_shift;
                }
                if bit_shift > 0 && dst + 1 < words {
                    f[dst + 1] |= src >> (64 - bit_shift);
                }
            }
        }

        let rem = m % 64;
        if rem > 0 {
            f[words - 1] &= (1u64 << rem) - 1;
        }
        for w in (0..words).rev() {
            if f[w] != 0 {
                let best = w * 64 + (63 - f[w].leading_zeros() as usize);
                return (m + best) as i32;
            }
        }
        m as i32
    }
}
