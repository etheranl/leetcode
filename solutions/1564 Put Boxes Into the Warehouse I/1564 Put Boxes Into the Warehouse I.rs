// @desc see:https://leetcode.com/problems/put-boxes-into-the-warehouse-i/description/

impl Solution {
    pub fn max_boxes_in_warehouse(mut boxes: Vec<i32>, warehouse: Vec<i32>) -> i32 {
        boxes.sort_unstable();
        boxes.reverse();
        let n = warehouse.len();
        let m = boxes.len();
        let mut i = 0;
        let mut j = 0;
        while i < m && j < n {
            if boxes[i] <= warehouse[j] {
                j += 1;
            }
            i += 1;
        }
        j as i32
    }
}
