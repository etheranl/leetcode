// @desc see:https://leetcode.com/problems/jump-game-viii/description/

impl Solution {
    pub fn min_cost(nums: Vec<i32>, costs: Vec<i32>) -> i64 {
        let n = nums.len();
        let mut g = vec![Vec::new(); n];
        let mut stk: Vec<usize> = Vec::new();
        for i in (0..n).rev() {
            while let Some(&top) = stk.last() {
                if nums[top] < nums[i] {
                    stk.pop();
                } else {
                    break;
                }
            }
            if let Some(&top) = stk.last() {
                g[i].push(top);
            }
            stk.push(i);
        }
        stk.clear();
        for i in (0..n).rev() {
            while let Some(&top) = stk.last() {
                if nums[top] >= nums[i] {
                    stk.pop();
                } else {
                    break;
                }
            }
            if let Some(&top) = stk.last() {
                g[i].push(top);
            }
            stk.push(i);
        }
        let mut f = vec![i64::MAX; n];
        f[0] = 0;
        for i in 0..n {
            if f[i] == i64::MAX {
                continue;
            }
            for &j in &g[i] {
                f[j] = f[j].min(f[i] + costs[j] as i64);
            }
        }
        f[n - 1]
    }
}
