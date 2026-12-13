// @desc see:https://leetcode.com/problems/minimum-pair-removal-to-sort-array-ii/description/

use std::collections::BTreeSet;

impl Solution {
    pub fn minimum_pair_removal(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut vals: Vec<i64> = nums.into_iter().map(|x| x as i64).collect();
        let mut inv = 0usize;
        let mut sl: BTreeSet<(i64, usize)> = BTreeSet::new();
        let mut idx: BTreeSet<usize> = (0..n).collect();

        for i in 0..n.saturating_sub(1) {
            if vals[i] > vals[i + 1] {
                inv += 1;
            }
            sl.insert((vals[i] + vals[i + 1], i));
        }

        let mut ans = 0i32;
        while inv > 0 {
            ans += 1;
            let (s, i) = sl.pop_first().unwrap();
            let j = idx.range((i + 1)..).next().copied().unwrap();
            if vals[i] > vals[j] {
                inv -= 1;
            }

            if let Some(h) = idx.range(..i).next_back().copied() {
                if vals[h] > vals[i] {
                    inv -= 1;
                }
                sl.remove(&(vals[h] + vals[i], h));
                if vals[h] > s {
                    inv += 1;
                }
                sl.insert((vals[h] + s, h));
            }

            if let Some(k) = idx.range((j + 1)..).next().copied() {
                if vals[j] > vals[k] {
                    inv -= 1;
                }
                sl.remove(&(vals[j] + vals[k], j));
                if s > vals[k] {
                    inv += 1;
                }
                sl.insert((s + vals[k], i));
            }

            vals[i] = s;
            idx.remove(&j);
        }

        ans
    }
}
