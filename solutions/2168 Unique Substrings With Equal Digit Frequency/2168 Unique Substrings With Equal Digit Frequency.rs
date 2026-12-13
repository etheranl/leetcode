// @desc see:https://leetcode.com/problems/unique-substrings-with-equal-digit-frequency/description/

use std::collections::HashSet;

impl Solution {
    pub fn equal_digit_frequency(s: String) -> i32 {
        let bytes = s.as_bytes();
        let n = bytes.len();
        let mut presum = vec![[0i32; 10]; n + 1];
        for (i, &c) in bytes.iter().enumerate() {
            presum[i + 1] = presum[i];
            presum[i + 1][(c - b'0') as usize] += 1;
        }
        let mut vis: HashSet<&[u8]> = HashSet::new();
        for i in 0..n {
            for j in i..n {
                let mut target = 0;
                let mut ok = true;
                for k in 0..10 {
                    let cnt = presum[j + 1][k] - presum[i][k];
                    if cnt > 0 {
                        if target == 0 {
                            target = cnt;
                        } else if target != cnt {
                            ok = false;
                            break;
                        }
                    }
                }
                if ok {
                    vis.insert(&bytes[i..=j]);
                }
            }
        }
        vis.len() as i32
    }
}
