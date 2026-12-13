// @desc see:https://leetcode.com/problems/minimum-number-of-string-groups-through-transformations/description/

use std::collections::HashSet;

impl Solution {
    fn smallest_representation(s: &[u8]) -> Vec<u8> {
        let n = s.len();
        if n == 0 {
            return Vec::new();
        }
        let mut ss = Vec::with_capacity(2 * n);
        ss.extend_from_slice(s);
        ss.extend_from_slice(s);

        let (mut i, mut j) = (0usize, 1usize);
        while j < n {
            let mut k = 0usize;
            while k < n && ss[i + k] == ss[j + k] {
                k += 1;
            }
            if k >= n {
                break;
            }
            if ss[i + k] < ss[j + k] {
                j += k + 1;
            } else {
                let next_j = j.max(i + k) + 1;
                i = j;
                j = next_j;
            }
        }
        ss[i..i + n].to_vec()
    }

    pub fn minimum_groups(words: Vec<String>) -> i32 {
        let mut set: HashSet<(Vec<u8>, Vec<u8>)> = HashSet::new();
        for word in words {
            let mut groups = [Vec::new(), Vec::new()];
            for (i, &ch) in word.as_bytes().iter().enumerate() {
                groups[i % 2].push(ch);
            }
            let s = Self::smallest_representation(&groups[0]);
            let t = Self::smallest_representation(&groups[1]);
            set.insert((s, t));
        }
        set.len() as i32
    }
}
