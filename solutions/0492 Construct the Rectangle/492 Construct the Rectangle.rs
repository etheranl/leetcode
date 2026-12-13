// @desc see:https://leetcode.com/problems/construct-the-rectangle/description/

impl Solution {
    pub fn construct_rectangle(area: i32) -> Vec<i32> {
        (f64::from(area).sqrt().ceil() as _..area)
            .find(|length| area % length == 0)
            .map_or_else(|| [area, 1], |length| [length, area / length])
            .to_vec()
    }
}
