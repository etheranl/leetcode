// @desc see:https://leetcode.com/problems/longest-ideal-subsequence/description/

impl Solution {
    fn fold_max(s: &[u32]) -> u32 {
        s.iter().fold(0, |max, &x| max.max(x))
    }

    pub fn longest_ideal_string(s: String, k: i32) -> i32 {
        let k = k.cast_unsigned() as usize;
        let mut cache = [0_u32; 26];

        for c in s.into_bytes() {
            let c = usize::from(c - b'a');

            cache[c] = Self::fold_max(&cache[c.saturating_sub(k)..=(c + k).min(25)]) + 1;
        }

        Self::fold_max(&cache) as _
    }
}
