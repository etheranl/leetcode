// @desc see:https://leetcode.com/problems/occurrences-after-bigram/description/

impl Solution {
    pub fn find_ocurrences(text: String, first: String, second: String) -> Vec<String> {
        let mut iter = text.split(' ');
        let mut prev_2 = iter.next().unwrap();
        let mut prev_1 = iter.next().unwrap();

        iter.filter_map(|word| {
            let result = (prev_2 == first && prev_1 == second).then(|| word.to_string());

            prev_2 = prev_1;
            prev_1 = word;

            result
        })
        .collect()
    }
}
