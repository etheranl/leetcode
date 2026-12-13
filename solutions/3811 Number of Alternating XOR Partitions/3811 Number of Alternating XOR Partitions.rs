// @desc see:https://leetcode.com/problems/number-of-alternating-xor-partitions/description/

use std::collections::HashMap;

impl Solution {
    pub fn alternating_xor(nums: Vec<i32>, target1: i32, target2: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut cnt1: HashMap<i32, i64> = HashMap::new();
        let mut cnt2: HashMap<i32, i64> = HashMap::new();
        cnt2.insert(0, 1);

        let mut pre = 0;
        let mut ans = 0i64;
        for x in nums {
            pre ^= x;
            let a = *cnt2.get(&(pre ^ target1)).unwrap_or(&0);
            let b = *cnt1.get(&(pre ^ target2)).unwrap_or(&0);
            ans = (a + b) % MOD;
            let e1 = cnt1.entry(pre).or_insert(0);
            *e1 = (*e1 + a) % MOD;
            let e2 = cnt2.entry(pre).or_insert(0);
            *e2 = (*e2 + b) % MOD;
        }
        ans as i32
    }
}
