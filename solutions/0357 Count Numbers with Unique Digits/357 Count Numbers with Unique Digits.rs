// @desc see:https://leetcode.com/problems/count-numbers-with-unique-digits/description/

impl Solution {
    pub fn count_numbers_with_unique_digits(n: i32) -> i32 {
        let mut result = 0;
        let mut permutations = 1;

        for i in (10 - n..10).rev() {
            result += permutations;
            permutations *= i;
        }

        result * 9 + 1
    }
}
