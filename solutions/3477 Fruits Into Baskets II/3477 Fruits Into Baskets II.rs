// @desc see:https://leetcode.com/problems/fruits-into-baskets-ii/description/

impl Solution {
    pub fn num_of_unplaced_fruits(fruits: Vec<i32>, baskets: Vec<i32>) -> i32 {
        let mut baskets = baskets;
        let mut result = fruits.len() as i32;

        for required in fruits {
            if let Some(capacity) = baskets.iter_mut().find(|capacity| **capacity >= required) {
                *capacity = 0;
                result -= 1;
            }
        }

        result
    }
}
