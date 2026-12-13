// @desc see:https://leetcode.com/problems/toggle-light-bulbs/description/

impl Solution {
    pub fn toggle_light_bulbs(bulbs: Vec<i32>) -> Vec<i32> {
        let mut bulbs = bulbs;
        let mut states = [false; 100];

        for bulb in &mut bulbs {
            let state = &mut states[bulb.cast_unsigned() as usize - 1];

            *state = !*state;
        }

        bulbs.clear();
        bulbs.extend((1..).zip(states).filter_map(|(i, on)| on.then_some(i)));

        bulbs
    }
}
