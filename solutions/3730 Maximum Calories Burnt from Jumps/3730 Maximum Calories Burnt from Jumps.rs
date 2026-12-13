// @desc see:https://leetcode.com/problems/maximum-calories-burnt-from-jumps/description/

impl Solution {
    pub fn max_calories_burnt(mut heights: Vec<i32>) -> i64 {
        if heights.is_empty() {
            return 0;
        }
        heights.sort_unstable();
        let mut ans = 0i64;
        let mut pre = 0i64;
        let mut l = 0usize;
        let mut r = heights.len() - 1;
        while l < r {
            let hr = heights[r] as i64;
            let hl = heights[l] as i64;
            ans += (hr - pre) * (hr - pre);
            ans += (hl - hr) * (hl - hr);
            pre = hl;
            l += 1;
            r -= 1;
        }
        let hr = heights[r] as i64;
        ans += (hr - pre) * (hr - pre);
        ans
    }
}
