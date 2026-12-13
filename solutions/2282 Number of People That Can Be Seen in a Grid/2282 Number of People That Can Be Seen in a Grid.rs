// @desc see:https://leetcode.com/problems/number-of-people-that-can-be-seen-in-a-grid/description/

impl Solution {
    pub fn see_people(heights: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        fn count_visible(nums: &[i32]) -> Vec<i32> {
            let n = nums.len();
            let mut res = vec![0i32; n];
            let mut stk: Vec<i32> = Vec::new();
            for i in (0..n).rev() {
                while let Some(&top) = stk.last() {
                    if top < nums[i] {
                        res[i] += 1;
                        stk.pop();
                    } else {
                        break;
                    }
                }
                if !stk.is_empty() {
                    res[i] += 1;
                }
                while let Some(&top) = stk.last() {
                    if top == nums[i] {
                        stk.pop();
                    } else {
                        break;
                    }
                }
                stk.push(nums[i]);
            }
            res
        }

        let m = heights.len();
        let n = heights[0].len();
        let mut ans: Vec<Vec<i32>> = heights.iter().map(|row| count_visible(row)).collect();
        let mut col = vec![0i32; m];
        for j in 0..n {
            for i in 0..m {
                col[i] = heights[i][j];
            }
            for (i, v) in count_visible(&col).into_iter().enumerate() {
                ans[i][j] += v;
            }
        }
        ans
    }
}
