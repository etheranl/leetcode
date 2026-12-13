// @desc see:https://leetcode.com/problems/smallest-greater-multiple-made-of-two-digits/description/

use std::collections::VecDeque;

impl Solution {
    pub fn find_integer(k: i32, mut digit1: i32, mut digit2: i32) -> i32 {
        if digit1 == 0 && digit2 == 0 {
            return -1;
        }
        if digit1 > digit2 {
            std::mem::swap(&mut digit1, &mut digit2);
        }
        let k64 = k as i64;
        let max_val = i32::MAX as i64;
        let mut q = VecDeque::new();
        q.push_back(0i64);
        while let Some(x) = q.pop_front() {
            if x > k64 && x % k64 == 0 {
                return x as i32;
            }
            let nx1 = x * 10 + digit1 as i64;
            if nx1 > 0 && nx1 <= max_val {
                q.push_back(nx1);
            }
            if digit1 != digit2 {
                let nx2 = x * 10 + digit2 as i64;
                if nx2 > 0 && nx2 <= max_val {
                    q.push_back(nx2);
                }
            }
        }
        -1
    }
}
