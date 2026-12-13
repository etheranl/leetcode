// @desc see:https://leetcode.com/problems/count-the-number-of-k-free-subsets/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_the_num_of_k_free_subsets(mut nums: Vec<i32>, k: i32) -> i64 {
        nums.sort_unstable();
        let mut groups: HashMap<i32, Vec<i32>> = HashMap::new();
        for x in nums {
            groups.entry(x % k).or_default().push(x);
        }
        let mut ans = 1i64;
        for arr in groups.values() {
            let m = arr.len();
            let mut f = vec![0i64; m + 1];
            f[0] = 1;
            f[1] = 2;
            for i in 2..=m {
                if arr[i - 1] - arr[i - 2] == k {
                    f[i] = f[i - 1] + f[i - 2];
                } else {
                    f[i] = f[i - 1] * 2;
                }
            }
            ans *= f[m];
        }
        ans
    }
}
