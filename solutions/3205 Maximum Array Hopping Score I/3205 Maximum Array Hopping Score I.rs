// @desc see:https://leetcode.com/problems/maximum-array-hopping-score-i/description/

impl Solution {
    pub fn max_score(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut f = vec![0; n];
        for i in (0..n - 1).rev() {
            for j in (i + 1)..n {
                f[i] = f[i].max((j - i) as i32 * nums[j] + f[j]);
            }
        }
        f[0]
    }
}
