// @desc see:https://leetcode.com/problems/fizz-buzz/description/

impl Solution {
    pub fn fizz_buzz(n: i32) -> Vec<String> {
        (1..=n)
            .map(|i| {
                if i % 3 == 0 {
                    if i % 5 == 0 {
                        String::from("FizzBuzz")
                    } else {
                        String::from("Fizz")
                    }
                } else if i % 5 == 0 {
                    String::from("Buzz")
                } else {
                    i.to_string()
                }
            })
            .collect()
    }
}
