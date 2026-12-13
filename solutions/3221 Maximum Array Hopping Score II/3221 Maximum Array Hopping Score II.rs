// @desc see:https://leetcode.com/problems/maximum-array-hopping-score-ii/description/

impl Solution {
    pub fn max_score(nums: Vec<i32>) -> i64 {
        let mut stk: Vec<usize> = Vec::new();
        for (i, &x) in nums.iter().enumerate() {
            while let Some(&top) = stk.last() {
                if nums[top] <= x {
                    stk.pop();
                } else {
                    break;
                }
            }
            stk.push(i);
        }
        let mut ans = 0i64;
        let mut i = 0;
        for j in stk {
            ans += (j - i) as i64 * nums[j] as i64;
            i = j;
        }
        ans
    }
}
