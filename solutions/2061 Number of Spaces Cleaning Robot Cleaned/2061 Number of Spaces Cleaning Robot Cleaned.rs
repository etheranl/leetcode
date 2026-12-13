// @desc see:https://leetcode.com/problems/number-of-spaces-cleaning-robot-cleaned/description/

impl Solution {
    pub fn number_of_clean_rooms(room: Vec<Vec<i32>>) -> i32 {
        let mut room = room;
        let m = room.len();
        let n = room[0].len();
        let mut vis = vec![vec![[false; 4]; n]; m];
        let dirs = [0isize, 1, 0, -1, 0];
        let (mut i, mut j, mut k) = (0usize, 0usize, 0usize);
        let mut ans = 0;
        loop {
            if vis[i][j][k] {
                break;
            }
            if room[i][j] == 0 {
                ans += 1;
                room[i][j] = -1;
            }
            vis[i][j][k] = true;
            let x = i as isize + dirs[k];
            let y = j as isize + dirs[k + 1];
            if x >= 0
                && x < m as isize
                && y >= 0
                && y < n as isize
                && room[x as usize][y as usize] != 1
            {
                i = x as usize;
                j = y as usize;
            } else {
                k = (k + 1) % 4;
            }
        }
        ans
    }
}
