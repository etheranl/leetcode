// @desc see:https://leetcode.com/problems/robot-room-cleaner/description/

use std::collections::HashSet;

pub struct Robot;
impl Robot {
    pub fn r#move(&self) -> bool {
        false
    }
    pub fn turn_left(&self) {}
    pub fn turn_right(&self) {}
    pub fn clean(&self) {}
}

impl Solution {
    pub fn clean_room(robot: &Robot) {
        const DIRS: [i32; 5] = [-1, 0, 1, 0, -1];
        fn dfs(robot: &Robot, i: i32, j: i32, d: usize, vis: &mut HashSet<(i32, i32)>) {
            vis.insert((i, j));
            robot.clean();
            for k in 0..4 {
                let nd = (d + k) % 4;
                let x = i + DIRS[nd];
                let y = j + DIRS[nd + 1];
                if !vis.contains(&(x, y)) && robot.r#move() {
                    dfs(robot, x, y, nd, vis);
                    robot.turn_right();
                    robot.turn_right();
                    robot.r#move();
                    robot.turn_right();
                    robot.turn_right();
                }
                robot.turn_right();
            }
        }

        let mut vis = HashSet::new();
        dfs(robot, 0, 0, 0, &mut vis);
    }
}
