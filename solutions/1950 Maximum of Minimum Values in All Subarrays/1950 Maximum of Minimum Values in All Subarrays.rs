// @desc see:https://leetcode.com/problems/maximum-of-minimum-values-in-all-subarrays/description/

impl Solution {
    pub fn find_maximums(nums: Vec<i32>) -> Vec<i32> {
        let n = nums.len();
        let mut left = vec![-1isize; n];
        let mut right = vec![n as isize; n];
        let mut stk: Vec<usize> = Vec::with_capacity(n);

        for (i, &x) in nums.iter().enumerate() {
            while let Some(&top) = stk.last()
                && nums[top] >= x
            {
                stk.pop();
            }
            if let Some(&top) = stk.last() {
                left[i] = top as isize;
            }
            stk.push(i);
        }

        stk.clear();
        for i in (0..n).rev() {
            let x = nums[i];
            while let Some(&top) = stk.last()
                && nums[top] >= x
            {
                stk.pop();
            }
            if let Some(&top) = stk.last() {
                right[i] = top as isize;
            }
            stk.push(i);
        }

        let mut ans = vec![i32::MIN; n];
        for i in 0..n {
            let m = (right[i] - left[i] - 1) as usize;
            ans[m - 1] = ans[m - 1].max(nums[i]);
        }
        for i in (0..n.saturating_sub(1)).rev() {
            ans[i] = ans[i].max(ans[i + 1]);
        }
        ans
    }
}
