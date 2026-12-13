// @desc see:https://leetcode.com/problems/fixed-point/description/

impl Solution {
    pub fn fixed_point(a: Vec<i32>) -> i32 {
        for i in 0..a.len() {
            if i as i32 == a[i] {
                return i as i32;
            }
        }
        -1
    }
}
