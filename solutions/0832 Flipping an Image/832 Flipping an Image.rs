// @desc see:https://leetcode.com/problems/flipping-an-image/description/

impl Solution {
    pub fn flip_and_invert_image(a: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let mut a = a;

        for row in &mut a {
            row.reverse();

            for cell in row {
                *cell = 1 - *cell;
            }
        }

        a
    }
}
