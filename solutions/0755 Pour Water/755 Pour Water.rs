// @desc see:https://leetcode.com/problems/pour-water/description/

impl Solution {
    pub fn pour_water(mut heights: Vec<i32>, v: i32, k: i32) -> Vec<i32> {
        for _ in 0..v {
            let mut cur = k as usize;
            while cur > 0 && heights[cur] >= heights[cur - 1] {
                cur -= 1;
            }
            while cur < heights.len() - 1 && heights[cur] >= heights[cur + 1] {
                cur += 1;
            }
            while cur > k as usize && heights[cur] >= heights[cur - 1] {
                cur -= 1;
            }
            heights[cur] += 1;
        }
        heights
    }
}
