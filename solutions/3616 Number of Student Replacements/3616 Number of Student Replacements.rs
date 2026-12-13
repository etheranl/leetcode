// @desc see:https://leetcode.com/problems/number-of-student-replacements/description/

impl Solution {
    pub fn total_replacements(ranks: Vec<i32>) -> i32 {
        let mut cur = ranks[0];
        let mut ans = 0;
        for x in ranks {
            if x < cur {
                cur = x;
                ans += 1;
            }
        }
        ans
    }
}
