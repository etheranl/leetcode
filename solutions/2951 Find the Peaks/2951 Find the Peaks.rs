// @desc see:https://leetcode.com/problems/find-the-peaks/description/

impl Solution {
    pub fn find_peaks(mountain: Vec<i32>) -> Vec<i32> {
        (1..mountain.len().checked_sub(1).unwrap())
            .filter_map(|i| (mountain[i] > mountain[i - 1].max(mountain[i + 1])).then_some(i as _))
            .collect()
    }
}
