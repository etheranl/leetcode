// @desc see:https://leetcode.com/problems/alternating-groups-i/description/

impl Solution {
    pub fn number_of_alternating_groups(colors: Vec<i32>) -> i32 {
        assert!(colors.len() > 2);

        let mut state = (colors[colors.len() - 2] << 1) | colors[colors.len() - 1];
        let mut result = 0;

        for color in colors {
            state = (state << 1) | color;
            result += i32::from(matches!(state & 0b_111, 0b_010 | 0b_101));
        }

        result
    }
}
