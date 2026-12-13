// @desc see:https://leetcode.com/problems/find-mirror-score-of-a-string/description/

impl Solution {
    pub fn calculate_score(s: String) -> i64 {
        let mut stacks = [const { Vec::<u32>::new() }; 26];
        let mut result = 0;

        (0..).zip(s.bytes()).for_each(|(i, c)| {
            let c = usize::from(c);

            if let Some(j) = stacks[usize::from(25 + b'a') - c].pop() {
                result += u64::from(i - j);
            } else {
                stacks[c - usize::from(b'a')].push(i);
            }
        });

        result.cast_signed()
    }
}
