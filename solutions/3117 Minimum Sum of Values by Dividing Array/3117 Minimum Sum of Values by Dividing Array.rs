// @desc see:https://leetcode.com/problems/minimum-sum-of-values-by-dividing-array/description/

use std::collections::HashMap;

impl Solution {
    pub fn minimum_value_sum(nums: Vec<i32>, and_values: Vec<i32>) -> i32 {
        const INF: i32 = 1 << 29;
        let mut memo: HashMap<u64, i32> = HashMap::new();

        fn dfs(
            i: usize,
            j: usize,
            mut a: i32,
            nums: &[i32],
            and_values: &[i32],
            memo: &mut HashMap<u64, i32>,
        ) -> i32 {
            let (n, m) = (nums.len(), and_values.len());
            if n - i < m - j {
                return INF;
            }
            if j == m {
                return if i == n { 0 } else { INF };
            }
            a &= nums[i];
            if a < and_values[j] {
                return INF;
            }
            let key = ((i as u64) << 36) | ((j as u64) << 32) | (a as u32 as u64);
            if let Some(&v) = memo.get(&key) {
                return v;
            }
            let mut ans = dfs(i + 1, j, a, nums, and_values, memo);
            if a == and_values[j] {
                ans = ans.min(dfs(i + 1, j + 1, -1, nums, and_values, memo) + nums[i]);
            }
            memo.insert(key, ans);
            ans
        }

        let ans = dfs(0, 0, -1, &nums, &and_values, &mut memo);
        if ans < INF { ans } else { -1 }
    }
}
