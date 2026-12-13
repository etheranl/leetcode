// @desc see:https://leetcode.com/problems/put-boxes-into-the-warehouse-ii/description/

impl Solution {
    pub fn max_boxes_in_warehouse(mut boxes: Vec<i32>, warehouse: Vec<i32>) -> i32 {
        boxes.sort_unstable();
        let n = warehouse.len();
        let mut l = 0;
        let mut r = n - 1;
        let mut limit = warehouse[l].max(warehouse[r]);
        let mut res = 0;
        while l <= r {
            let taller = warehouse[l].max(warehouse[r]);
            while let Some(&max) = boxes.last() {
                if max > limit || max > taller {
                    boxes.pop();
                } else {
                    break;
                }
            }
            if boxes.pop().is_none() {
                break;
            }
            res += 1;
            if l == r {
                break;
            }
            if warehouse[l] <= warehouse[r] {
                limit = limit.min(warehouse[r]);
                r -= 1;
            } else {
                limit = limit.min(warehouse[l]);
                l += 1;
            }
        }
        res
    }
}
