// @desc see:https://leetcode.com/problems/most-expensive-item-that-can-not-be-bought/description/

impl Solution {
    pub fn most_expensive_item(prime_one: i32, prime_two: i32) -> i32 {
        prime_one * prime_two - prime_one - prime_two
    }
}
