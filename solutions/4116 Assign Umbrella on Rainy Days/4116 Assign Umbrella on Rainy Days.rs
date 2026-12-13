// @desc see:https://leetcode.com/problems/assign-umbrella-on-rainy-days/description/

impl Solution {
    pub fn assign_umbrella(rain: Vec<i32>) -> Vec<String> {
        let mut diff = 0;

        rain.iter()
            .enumerate()
            .map(|(i, &x)| {
                String::from(if x != 0 {
                    if rain.get(i + 1).is_some_and(|&x| x != 0) && diff <= 0 {
                        diff += 1;

                        "Alice"
                    } else {
                        diff -= 1;

                        "Bob"
                    }
                } else {
                    "None"
                })
            })
            .collect()
    }
}
