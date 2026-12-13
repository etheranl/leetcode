// @desc see:https://leetcode.com/problems/minimum-queen-moves-to-reach-target/description/

impl Solution {
    pub fn min_queen_moves(source: Vec<i32>, target: Vec<i32>) -> i32 {
        let [x_1, y_1] = <[_; 2]>::try_from(source).ok().unwrap();
        let [x_2, y_2] = <[_; 2]>::try_from(target).ok().unwrap();

        #[expect(clippy::suspicious_operation_groupings, reason = "by design")]
        if x_1 == x_2 {
            if y_1 == y_2 {
                return 0;
            }
        } else if y_1 != y_2 && x_1.abs_diff(x_2) != y_1.abs_diff(y_2) {
            return 2;
        }

        1
    }
}
