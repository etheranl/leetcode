// @desc see:https://leetcode.com/problems/time-needed-to-receive-candy/description/

impl Solution {
    pub fn candy_distribution(num_adults: i32, num_children: i32) -> i32 {
        let a = num_adults as i64;
        let c = num_children as i64;
        (5 * ((c + 8) / 8).min((a + c + 12) / 12) - 5) as i32
    }
}
