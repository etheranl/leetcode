// @desc see:https://leetcode.com/problems/missing-number-in-arithmetic-progression/description/

impl Solution {
    pub fn missing_number(arr: Vec<i32>) -> i32 {
        let n = arr.len();
        let delta = (arr[n - 1] - arr[0]) / n as i32;
        for i in 1..n {
            let v = arr[0] + delta * i as i32;
            if arr[i] != v {
                return v;
            }
        }
        0
    }
}
