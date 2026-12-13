// @desc see:https://leetcode.com/problems/sum-of-digits-in-the-minimum-number/description/

use std::i32;

impl Solution {
    pub fn sum_of_digits(a: Vec<i32>) -> i32 {
        let mut min = i32::MAX;
        for x in a {
            min = i32::min(x, min);
        }
        let mut sum = 0;
        while min > 0 {
            sum += min % 10;
            min /= 10;
        }
        if sum % 2 == 0 {
            1
        } else {
            0
        }
    }
}
