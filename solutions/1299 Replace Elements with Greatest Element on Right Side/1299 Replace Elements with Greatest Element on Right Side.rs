// @desc see:https://leetcode.com/problems/replace-elements-with-greatest-element-on-right-side/description/

use std::mem;

impl Solution {
    pub fn replace_elements(arr: Vec<i32>) -> Vec<i32> {
        let mut arr = arr;
        let mut max = -1;

        for value in arr.iter_mut().rev() {
            max = max.max(mem::replace(value, max));
        }

        arr
    }
}
