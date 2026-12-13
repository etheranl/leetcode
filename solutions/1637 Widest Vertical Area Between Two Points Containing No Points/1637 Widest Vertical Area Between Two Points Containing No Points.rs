// @desc see:https://leetcode.com/problems/widest-vertical-area-between-two-points-containing-no-points/description/

impl Solution {
    pub fn max_width_of_vertical_area(points: Vec<Vec<i32>>) -> i32 {
        let mut xs = points
            .into_iter()
            .map(|point| point[0].cast_unsigned())
            .collect::<Box<_>>();

        xs.sort_unstable();

        let mut iter = xs.iter().copied();
        let mut prev: u32 = iter.next().unwrap();
        let mut result = 0;

        for x in iter {
            result = result.max(x - prev);
            prev = x;
        }

        result as _
    }
}
