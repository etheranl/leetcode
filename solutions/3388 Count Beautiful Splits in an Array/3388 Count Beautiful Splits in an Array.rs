// @desc see:https://leetcode.com/problems/count-beautiful-splits-in-an-array/description/

impl Solution {
    pub fn beautiful_splits(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut lcp = vec![vec![0u16; n + 1]; n + 1];
        for i in (0..n).rev() {
            for j in ((i + 1)..n).rev() {
                if nums[i] == nums[j] {
                    lcp[i][j] = lcp[i + 1][j + 1] + 1;
                }
            }
        }

        let mut ans = 0i32;
        for i in 1..n.saturating_sub(1) {
            for j in (i + 1)..n {
                let a = i <= j - i && (lcp[0][i] as usize) >= i;
                let b = j - i <= n - j && (lcp[i][j] as usize) >= j - i;
                if a || b {
                    ans += 1;
                }
            }
        }
        ans
    }
}
