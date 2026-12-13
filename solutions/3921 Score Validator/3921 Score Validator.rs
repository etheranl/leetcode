// @desc see:https://leetcode.com/problems/score-validator/description/

impl Solution {
    pub fn score_validator(events: Vec<String>) -> Vec<i32> {
        let mut score = 0;
        let mut counter = 0;

        for event in events {
            score += match event.as_str() {
                "0" => continue,
                "2" => 2,
                "3" => 3,
                "4" => 4,
                "6" => 6,
                "W" => {
                    counter += 1;

                    if counter == 10 {
                        break;
                    }

                    continue;
                }
                _ => 1,
            };
        }

        vec![score, counter]
    }
}
