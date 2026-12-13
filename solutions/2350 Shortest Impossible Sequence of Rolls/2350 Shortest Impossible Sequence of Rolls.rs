// @desc see:https://leetcode.com/problems/shortest-impossible-sequence-of-rolls/description/

impl Solution {
    pub fn shortest_sequence(rolls: Vec<i32>, k: i32) -> i32 {
        let k = k.cast_unsigned();
        let mut states = vec![false; k as usize].into_boxed_slice();
        let mut current_count_count = k;
        let mut current_count_state = false;
        let mut result = 1;

        for roll in rolls {
            let state = &mut states[roll.cast_unsigned() as usize - 1];

            if *state == current_count_state {
                *state = !current_count_state;

                if current_count_count == 1 {
                    current_count_count = k;
                    current_count_state = !current_count_state;
                    result += 1;
                } else {
                    current_count_count -= 1;
                }
            }
        }

        result
    }
}
