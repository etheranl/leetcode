// @desc see:https://leetcode.com/problems/distribute-candies-to-people/description/

impl Solution {
    pub fn distribute_candies(candies: i32, num_people: i32) -> Vec<i32> {
        let mut candies = candies.cast_unsigned();
        let num_people = num_people.cast_unsigned();
        let mut required = 1;
        let mut result = vec![0; num_people as usize];

        loop {
            for target in &mut result {
                if candies <= required {
                    *target += candies as i32;

                    return result;
                }

                *target += required as i32;
                candies -= required;
                required += 1;
            }
        }
    }
}
