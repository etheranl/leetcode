// @desc see:https://leetcode.com/problems/ugly-number/description/

impl Solution {
    pub fn is_ugly(num: i32) -> bool {
        if num <= 0 {
            false
        } else {
            let mut num = num;

            while num % 2 == 0 {
                num /= 2;
            }

            while num % 3 == 0 {
                num /= 3;
            }

            while num % 5 == 0 {
                num /= 5;
            }

            num == 1
        }
    }
}
