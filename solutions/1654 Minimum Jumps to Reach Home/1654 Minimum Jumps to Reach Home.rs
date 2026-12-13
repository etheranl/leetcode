// @desc see:https://leetcode.com/problems/minimum-jumps-to-reach-home/description/

impl Solution {
    pub fn minimum_jumps(forbidden: Vec<i32>, a: i32, b: i32, x: i32) -> i32 {
        if x == 0 {
            return 0;
        }
        let a = a as usize;
        let b = b as usize;
        let x = x as usize;

        let mut visited = vec![0; 6000];
        visited[0] = 2;
        for i in forbidden.iter() {
            visited[(*i) as usize] = 2;
        }
        let mut q = std::collections::VecDeque::new();

        q.push_back((0, 0, true));

        while let Some((p, c, forward)) = q.pop_front() {
            if p + a == x {
                return c + 1;
            }
            if p + a < 6000 && visited[p + a] != 2 {
                visited[p + a] = 2;
                q.push_back((p + a, c + 1, true));
            }

            if forward && p > b {
                if p - b == x {
                    return c + 1;
                }
                if visited[p - b] == 0 {
                    visited[p - b] = 1;
                    q.push_back((p - b, c + 1, false));
                }
            }
        }

        -1
    }
}
