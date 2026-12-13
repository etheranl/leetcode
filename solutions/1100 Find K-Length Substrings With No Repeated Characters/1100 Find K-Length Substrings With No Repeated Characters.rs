// @desc see:https://leetcode.com/problems/find-k-length-substrings-with-no-repeated-characters/description/

use std::collections::HashMap;

impl Solution {
    pub fn num_k_len_substr_no_repeats(s: String, k: i32) -> i32 {
        let k = k as usize;
        if s.len() < k {
            return 0;
        }
        let mut hm: HashMap<char, usize> = HashMap::new();
        let mut res = 0;
        let s: Vec<char> = s.chars().collect();
        let n = s.len();
        for i in 0..n {
            let ci = s[i];
            *hm.entry(ci).or_default() += 1;
            if i >= k {
                let j = i - k;
                let cj = s[j];
                *hm.entry(cj).or_default() -= 1;
            }
            if hm.values().filter(|&v| *v == 1).sum::<usize>() == k {
                res += 1;
            }
        }
        res
    }
}
