// @desc see:https://leetcode.com/problems/minimum-path-cost-in-a-hidden-grid/description/

use std::cmp::Reverse;
use std::collections::{BinaryHeap, HashMap};

pub struct GridMaster;

impl GridMaster {
    pub fn can_move(&self, _direction: char) -> bool {
        false
    }
    pub fn r#move(&self, _direction: char) -> i32 {
        0
    }
    pub fn is_target(&self) -> bool {
        false
    }
}

impl Solution {
    pub fn find_shortest_path(master: &GridMaster) -> i32 {
        const DIRS: [(char, char, i32, i32); 4] = [
            ('U', 'D', -1, 0),
            ('R', 'L', 0, 1),
            ('D', 'U', 1, 0),
            ('L', 'R', 0, -1),
        ];

        fn dfs(
            master: &GridMaster,
            x: i32,
            y: i32,
            costs: &mut HashMap<(i32, i32), i32>,
            target: &mut Option<(i32, i32)>,
        ) {
            if master.is_target() {
                *target = Some((x, y));
            }
            for &(mv, back, dx, dy) in &DIRS {
                let nx = x + dx;
                let ny = y + dy;
                if !costs.contains_key(&(nx, ny)) && master.can_move(mv) {
                    let cost = master.r#move(mv);
                    costs.insert((nx, ny), cost);
                    dfs(master, nx, ny, costs, target);
                    master.r#move(back);
                }
            }
        }

        let mut costs = HashMap::new();
        costs.insert((0, 0), 0);
        let mut target = None;
        dfs(master, 0, 0, &mut costs, &mut target);

        let Some(goal) = target else {
            return -1;
        };

        let mut dist: HashMap<(i32, i32), i32> = HashMap::new();
        dist.insert((0, 0), 0);
        let mut pq = BinaryHeap::new();
        pq.push(Reverse((0, 0, 0)));

        while let Some(Reverse((w, x, y))) = pq.pop() {
            if (x, y) == goal {
                return w;
            }
            if w > *dist.get(&(x, y)).unwrap_or(&i32::MAX) {
                continue;
            }
            for &(_, _, dx, dy) in &DIRS {
                let nx = x + dx;
                let ny = y + dy;
                if let Some(&c) = costs.get(&(nx, ny)) {
                    let nd = w + c;
                    if nd < *dist.get(&(nx, ny)).unwrap_or(&i32::MAX) {
                        dist.insert((nx, ny), nd);
                        pq.push(Reverse((nd, nx, ny)));
                    }
                }
            }
        }

        -1
    }
}
