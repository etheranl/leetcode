// @desc see:https://leetcode.com/problems/apply-operations-to-make-all-array-elements-equal-to-zero/description/

impl Solution {
    pub fn check_array(nums: Vec<i32>, k: i32) -> bool {
        let n = nums.len();
        let k = k as usize;
        let mut d = vec![0i64; n + 1];
        let mut s = 0i64;
        for (i, &num) in nums.iter().enumerate() {
            s += d[i];
            let x = num as i64 + s;
            if x == 0 {
                continue;
            }
            if x < 0 || i + k > n {
                return false;
            }
            s -= x;
            d[i + k] += x;
        }
        true
    }
}
