// @desc see:https://leetcode.com/problems/maximum-distance-between-unequal-words-in-array-ii/description/

impl Solution {
    pub fn max_distance(words: Vec<String>) -> i32 {
        let n = words.len();
        let mut ans = 0usize;
        for i in 0..n {
            if words[i] != words[0] {
                ans = ans.max(i + 1);
            }
            if words[i] != words[n - 1] {
                ans = ans.max(n - i);
            }
        }
        ans as i32
    }
}
