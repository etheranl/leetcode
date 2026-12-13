// @desc see:https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-iii/description/

use std::collections::HashMap;

impl Solution {
    pub fn maximum_length(nums: Vec<i32>, k: i32) -> i32 {
        let n = nums.len();
        let mut f = vec![1i32; n];
        let mut last: HashMap<i32, usize> = HashMap::new();
        let mut ans = 1i32;

        for (i, &v) in nums.iter().enumerate() {
            let x = v % k;
            let y = (k - x) % k;
            if let Some(&j) = last.get(&y) {
                f[i] = f[i].max(f[j] + 1);
                ans = ans.max(f[i]);
            }
            last.insert(x, i);
        }

        ans
    }
}
