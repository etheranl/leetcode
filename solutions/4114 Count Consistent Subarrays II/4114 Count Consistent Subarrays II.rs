// @desc see:https://leetcode.com/problems/count-consistent-subarrays-ii/description/

impl Solution {
    pub fn count_consistent(nums: Vec<i32>) -> i64 {
        let n = nums.len();
        let mut left = vec![-1isize; n];
        let mut stk: Vec<usize> = Vec::new();
        for (i, &x) in nums.iter().enumerate() {
            while let Some(&top) = stk.last() {
                if (nums[top] & x) == x {
                    stk.pop();
                } else {
                    break;
                }
            }
            if let Some(&top) = stk.last() {
                left[i] = top as isize;
            }
            stk.push(i);
        }

        stk.clear();
        let mut ans = 0i64;
        for i in (0..n).rev() {
            let x = nums[i];
            while let Some(&top) = stk.last() {
                if nums[top] != x && (nums[top] & x) == x {
                    stk.pop();
                } else {
                    break;
                }
            }
            let right = stk.last().copied().unwrap_or(n) as isize;
            stk.push(i);
            ans += (i as isize - left[i]) as i64 * (right - i as isize) as i64;
        }

        ans
    }
}
