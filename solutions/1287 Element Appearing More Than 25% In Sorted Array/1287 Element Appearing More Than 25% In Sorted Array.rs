// @desc see:https://leetcode.com/problems/element-appearing-more-than-25-in-sorted-array/description/

impl Solution {
    pub fn find_special_integer(arr: Vec<i32>) -> i32 {
        let target = arr.len() / 4;
        let mut current = 0;
        let mut length = 0;

        for value in arr {
            if value == current {
                length += 1;
            } else {
                current = value;
                length = 1;
            }

            if length > target {
                break;
            }
        }

        current
    }
}
