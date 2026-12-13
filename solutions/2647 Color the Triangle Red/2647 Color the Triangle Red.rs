// @desc see:https://leetcode.com/problems/color-the-triangle-red/description/

impl Solution {
    pub fn color_red(n: i32) -> Vec<Vec<i32>> {
        let mut ans = vec![vec![1, 1]];
        let mut i = n;
        let mut k = 0;
        while i > 1 {
            match k {
                0 => {
                    for j in (1..(i << 1)).step_by(2) {
                        ans.push(vec![i, j]);
                    }
                }
                1 => ans.push(vec![i, 2]),
                2 => {
                    for j in (3..(i << 1)).step_by(2) {
                        ans.push(vec![i, j]);
                    }
                }
                _ => ans.push(vec![i, 1]),
            }
            i -= 1;
            k = (k + 1) % 4;
        }
        ans
    }
}
