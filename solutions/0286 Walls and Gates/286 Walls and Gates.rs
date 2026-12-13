// @desc see:https://leetcode.com/problems/walls-and-gates/description/

use std::collections::VecDeque;

impl Solution {
    pub fn walls_and_gates(rooms: &mut Vec<Vec<i32>>) {
        let n = rooms.len();
        if n == 0 {
            return;
        }
        let m = rooms[0].len();
        if m == 0 {
            return;
        }
        let mut queue: VecDeque<(usize, usize, i32)> = VecDeque::new();
        for i in 0..n {
            for j in 0..m {
                if rooms[i][j] == 0 {
                    queue.push_back((i, j, 0));
                }
            }
        }
        while let Some((i, j, dist)) = queue.pop_front() {
            let dist = dist + 1;
            if i > 0 && rooms[i - 1][j] > 0 && dist < rooms[i - 1][j] {
                rooms[i - 1][j] = dist;
                queue.push_back((i - 1, j, dist));
            }
            if j > 0 && rooms[i][j - 1] > 0 && dist < rooms[i][j - 1] {
                rooms[i][j - 1] = dist;
                queue.push_back((i, j - 1, dist));
            }
            if i + 1 < n && rooms[i + 1][j] > 0 && dist < rooms[i + 1][j] {
                rooms[i + 1][j] = dist;
                queue.push_back((i + 1, j, dist));
            }
            if j + 1 < m && rooms[i][j + 1] > 0 && dist < rooms[i][j + 1] {
                rooms[i][j + 1] = dist;
                queue.push_back((i, j + 1, dist));
            }
        }
    }
}
