// @desc see:https://leetcode.com/problems/maximum-number-of-books-you-can-take/description/

impl Solution {
    pub fn maximum_books(books: Vec<i32>) -> i64 {
        let n = books.len();
        let nums: Vec<i64> = books
            .iter()
            .enumerate()
            .map(|(i, &v)| v as i64 - i as i64)
            .collect();
        let mut left = vec![-1isize; n];
        let mut stk: Vec<usize> = Vec::new();
        for (i, &v) in nums.iter().enumerate() {
            while let Some(&top) = stk.last() {
                if nums[top] >= v {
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
        let mut dp = vec![0i64; n];
        let mut ans = 0i64;
        for (i, &v) in books.iter().enumerate() {
            let v = v as i64;
            let j = left[i];
            let cnt = v.min((i as isize - j) as i64);
            let u = v - cnt + 1;
            let s = (u + v) * cnt / 2;
            dp[i] = s;
            if j != -1 {
                dp[i] += dp[j as usize];
            }
            ans = ans.max(dp[i]);
        }
        ans
    }
}
