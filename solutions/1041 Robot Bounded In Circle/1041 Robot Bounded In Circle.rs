// @desc see:https://leetcode.com/problems/robot-bounded-in-circle/description/

impl Solution {
    pub fn is_robot_bounded(instructions: String) -> bool {
        let mut location = (0, 0);
        let mut direction = (0_i8, 1_i8);

        for instruction in instructions.into_bytes() {
            match instruction {
                b'G' => {
                    location.0 += direction.0;
                    location.1 += direction.1;
                }
                b'L' => direction = (-direction.1, direction.0),
                _ => direction = (direction.1, -direction.0),
            }
        }

        location == (0, 0) || direction != (0, 1)
    }
}
