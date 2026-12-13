// @desc see:https://leetcode.com/problems/minimum-bitwise-or-from-grid/description/

impl Solution {
    pub fn minimum_or(grid: Vec<Vec<i32>>) -> i32 {
        let mx = grid
            .iter()
            .flat_map(|r| r.iter())
            .copied()
            .max()
            .unwrap_or(0) as u32;
        let m = (32 - mx.leading_zeros()) as usize;
        let mut ans = 0i32;

        for i in (0..m).rev() {
            let mask = ans | ((1 << i) - 1);
            let ok = grid
                .iter()
                .all(|row| row.iter().any(|&x| (x | mask) == mask));
            if !ok {
                ans |= 1 << i;
            }
        }
        ans
    }
}
