// @desc see:https://leetcode.com/problems/elements-in-array-after-removing-and-replacing-elements/description/

impl Solution {
    pub fn element_in_nums(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = nums.len();
        let mut ans = Vec::with_capacity(queries.len());
        for q in &queries {
            let t = (q[0] as usize) % (n * 2);
            let i = q[1] as usize;
            if t < n && i < n - t {
                ans.push(nums[i + t]);
            } else if t > n && i < t - n {
                ans.push(nums[i]);
            } else {
                ans.push(-1);
            }
        }
        ans
    }
}
