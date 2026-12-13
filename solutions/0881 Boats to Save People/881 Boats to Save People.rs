// @desc see:https://leetcode.com/problems/boats-to-save-people/description/

impl Solution {
    pub fn num_rescue_boats(people: Vec<i32>, limit: i32) -> i32 {
        let mut people = people;

        people.sort_unstable();

        let mut result = 0;
        let mut iter = people.iter().copied();

        'outer: while let Some(left) = iter.next() {
            loop {
                result += 1;

                if let Some(right) = iter.next_back() {
                    if left + right <= limit {
                        break;
                    }
                } else {
                    break 'outer;
                }
            }
        }

        result
    }
}
