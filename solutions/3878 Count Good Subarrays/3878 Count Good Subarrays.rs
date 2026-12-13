// @desc see:https://leetcode.com/problems/count-good-subarrays/description/

impl Solution {
    pub fn count_good_subarrays(nums: Vec<i32>) -> i64 {
        let n = nums.len();
        let mut l = vec![-1isize; n];
        let mut stk: Vec<usize> = Vec::with_capacity(n);

        for (i, &x) in nums.iter().enumerate() {
            while let Some(&top) = stk.last() {
                if nums[top] < x && (nums[top] | x) == x {
                    stk.pop();
                } else {
                    break;
                }
            }
            if let Some(&top) = stk.last() {
                l[i] = top as isize;
            }
            stk.push(i);
        }

        let mut r = vec![n; n];
        stk.clear();
        for i in (0..n).rev() {
            while let Some(&top) = stk.last() {
                if (nums[top] | nums[i]) == nums[i] {
                    stk.pop();
                } else {
                    break;
                }
            }
            if let Some(&top) = stk.last() {
                r[i] = top;
            }
            stk.push(i);
        }

        let mut ans = 0i64;
        for i in 0..n {
            ans += (i as isize - l[i]) as i64 * (r[i] - i) as i64;
        }
        ans
    }
}
