// @desc see:https://leetcode.com/problems/snake-in-matrix/description/

impl Solution {
    pub fn final_position_of_snake(n: i32, commands: Vec<String>) -> i32 {
        let mut position = 0;

        for command in commands {
            match command.bytes().next() {
                Some(b'D') => position += n,
                Some(b'L') => position -= 1,
                Some(b'R') => position += 1,
                _ => position -= n,
            }
        }

        position
    }
}
