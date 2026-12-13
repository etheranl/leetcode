// @desc see:https://leetcode.com/problems/maximum-sum-of-an-hourglass/description/

impl Solution {
    pub fn max_sum(grid: Vec<Vec<i32>>) -> i32 {
        grid.windows(3).fold(0, |max, rows| {
            let [row_0, row_1, row_2]: &[_; 3] = rows.try_into().ok().unwrap();

            row_0
                .windows(3)
                .zip(row_1.windows(3))
                .zip(row_2.windows(3))
                .fold(max, |max, ((top, middle), bottom)| {
                    let top: &[_; 3] = top.try_into().ok().unwrap();
                    let middle: &[_; 3] = middle.try_into().ok().unwrap();
                    let bottom: &[_; 3] = bottom.try_into().ok().unwrap();

                    u32::max(
                        max,
                        (top.iter().sum::<i32>() + middle[1] + bottom.iter().sum::<i32>()).cast_unsigned(),
                    )
                })
        }) as _
    }
}
