// @desc see:https://leetcode.com/problems/buildings-with-an-ocean-view/description/

impl Solution {
    pub fn find_buildings(heights: Vec<i32>) -> Vec<i32> {
        let mut stack = vec![];
        let n = heights.len();
        for i in 0..n {
            while let Some(&j) = stack.last() {
                if heights[j] <= heights[i] {
                    stack.pop();
                } else {
                    break;
                }
            }
            stack.push(i);
        }
        stack.into_iter().map(|i| i as i32).collect()
    }
}
