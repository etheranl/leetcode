// @desc see:https://leetcode.com/problems/minimum-capacity-box/description/

impl Solution {
    pub fn minimum_index(capacity: Vec<i32>, item_size: i32) -> i32 {
        let item_size = item_size.cast_unsigned();
        let mut result = u32::MAX;
        let mut min_capacity = u32::MAX;

        (0..).zip(capacity).for_each(|(i, capacity)| {
            let capacity = capacity.cast_unsigned();

            if capacity >= item_size && capacity < min_capacity {
                min_capacity = capacity;
                result = i;
            }
        });

        result.cast_signed()
    }
}
