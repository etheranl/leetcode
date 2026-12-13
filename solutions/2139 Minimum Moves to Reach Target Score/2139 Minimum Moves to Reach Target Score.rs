// @desc see:https://leetcode.com/problems/minimum-moves-to-reach-target-score/description/

impl Solution {
    pub fn min_moves(target: i32, max_doubles: i32) -> i32 {
        let mut target = target.cast_unsigned();
        let mut max_doubles = max_doubles.cast_unsigned();
        let mut result = 0;

        if target > 1 {
            loop {
                if max_doubles == 0 {
                    result += target - 1;

                    break;
                }

                result += (target & 1) + 1;
                target >>= 1;

                if target > 1 {
                    max_doubles -= 1;
                } else {
                    break;
                }
            }
        }

        result as _
    }
}
