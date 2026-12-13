// @desc see:https://leetcode.com/problems/find-the-sum-of-subsequence-powers/description/

use std::collections::HashMap;

impl Solution {
    pub fn sum_of_powers(mut nums: Vec<i32>, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        nums.sort_unstable();
        let n = nums.len();
        let mut memo: HashMap<(usize, usize, usize, i32), i64> = HashMap::new();

        fn dfs(
            i: usize,
            j: usize,
            k: usize,
            mi: i32,
            nums: &[i32],
            memo: &mut HashMap<(usize, usize, usize, i32), i64>,
        ) -> i64 {
            let n = nums.len();
            if i >= n {
                return if k == 0 { (mi as i64) % MOD } else { 0 };
            }
            if n - i < k {
                return 0;
            }
            let key = (i, j, k, mi);
            if let Some(&v) = memo.get(&key) {
                return v;
            }
            let mut ans = dfs(i + 1, j, k, mi, nums, memo);
            if k > 0 {
                let next_mi = if j == n { mi } else { mi.min(nums[i] - nums[j]) };
                ans = (ans + dfs(i + 1, i, k - 1, next_mi, nums, memo)) % MOD;
            }
            memo.insert(key, ans);
            ans
        }

        dfs(0, n, k as usize, i32::MAX, &nums, &mut memo) as i32
    }
}
