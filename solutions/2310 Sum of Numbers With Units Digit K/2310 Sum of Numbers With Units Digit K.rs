// @desc see:https://leetcode.com/problems/sum-of-numbers-with-units-digit-k/description/

impl Solution {
    pub fn minimum_numbers(num: i32, k: i32) -> i32 {
        let num = num as u16;
        let k = k as u16;

        if num == 0 {
            return 0;
        }

        let num_unit_digit = num % 10;
        let mut x = k;
        let mut count = 1;

        while x <= num {
            let unit_digit = x % 10;

            if unit_digit == num_unit_digit {
                return count;
            }

            if unit_digit == 0 {
                return -1;
            }

            x += k;
            count += 1;
        }

        -1
    }
}
