// @desc see:https://leetcode.com/problems/minimum-moves-to-get-a-peaceful-board/description/

impl Solution {
    pub fn min_moves(mut rooks: Vec<Vec<i32>>) -> i32 {
        let mut ans = 0;
        rooks.sort_unstable_by_key(|r| r[0]);
        for (i, r) in rooks.iter().enumerate() {
            ans += (r[0] - i as i32).abs();
        }
        rooks.sort_unstable_by_key(|r| r[1]);
        for (j, r) in rooks.iter().enumerate() {
            ans += (r[1] - j as i32).abs();
        }
        ans
    }
}
