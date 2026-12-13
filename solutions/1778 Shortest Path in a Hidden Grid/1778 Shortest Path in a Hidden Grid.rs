// @desc see:https://leetcode.com/problems/shortest-path-in-a-hidden-grid/description/

use std::collections::{HashSet, VecDeque};

pub struct GridMaster;

impl GridMaster {
    pub fn can_move(&self, _direction: char) -> bool {
        false
    }
    pub fn r#move(&self, _direction: char) {}
    pub fn is_target(&self) -> bool {
        false
    }
}

impl Solution {
    pub fn find_shortest_path(master: &GridMaster) -> i32 {
        const DIRS: [(char, char, i32, i32); 4] = [
            ('U', 'D', -1, 0),
            ('D', 'U', 1, 0),
            ('L', 'R', 0, -1),
            ('R', 'L', 0, 1),
        ];

        fn dfs(
            master: &GridMaster,
            x: i32,
            y: i32,
            visited: &mut HashSet<(i32, i32)>,
            target: &mut Option<(i32, i32)>,
        ) {
            if !visited.insert((x, y)) {
                return;
            }
            if master.is_target() {
                *target = Some((x, y));
                return;
            }
            for &(mv, back, dx, dy) in &DIRS {
                if master.can_move(mv) {
                    master.r#move(mv);
                    dfs(master, x + dx, y + dy, visited, target);
                    master.r#move(back);
                }
            }
        }

        let mut visited = HashSet::new();
        let mut target = None;
        dfs(master, 0, 0, &mut visited, &mut target);

        let Some(goal) = target else {
            return -1;
        };

        let mut bfs_vis = HashSet::new();
        let mut q = VecDeque::new();
        bfs_vis.insert((0, 0));
        q.push_back((0, 0, 0));

        while let Some((x, y, dist)) = q.pop_front() {
            if (x, y) == goal {
                return dist;
            }
            for &(_, _, dx, dy) in &DIRS {
                let nx = x + dx;
                let ny = y + dy;
                if visited.contains(&(nx, ny)) && bfs_vis.insert((nx, ny)) {
                    q.push_back((nx, ny, dist + 1));
                }
            }
        }

        -1
    }
}
