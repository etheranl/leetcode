// @desc see:https://leetcode.com/problems/longest-common-subsequence-between-sorted-arrays/description/

impl Solution {
    pub fn longest_common_subsequence(arrays: Vec<Vec<i32>>) -> Vec<i32> {
        let mut cnt = [0usize; 101];
        let total = arrays.len();
        for row in arrays {
            for x in row {
                cnt[x as usize] += 1;
            }
        }
        (1..=100)
            .filter(|&x| cnt[x] == total)
            .map(|x| x as i32)
            .collect()
    }
}
