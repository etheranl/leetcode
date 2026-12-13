// @desc see:https://leetcode.com/problems/count-of-sub-multisets-with-bounded-sum/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_sub_multisets(nums: Vec<i32>, l: i32, r: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut multiset: HashMap<usize, usize> = HashMap::new();
        for num in nums {
            *multiset.entry(num as usize).or_insert(0) += 1;
        }
        let (l, r) = (l as usize, r as usize);
        let mut mem = vec![0i64; r + 1];
        mem[0] = 1;
        let mut prefix = vec![0i64; r + 1];
        for (num, occ) in multiset {
            if num == 0 {
                let mult = occ as i64 + 1;
                for v in &mut mem {
                    *v = *v * mult % MOD;
                }
                continue;
            }
            prefix.copy_from_slice(&mem);
            for sum in num..=r {
                prefix[sum] = (prefix[sum] + prefix[sum - num]) % MOD;
            }
            let span = num.saturating_mul(occ + 1);
            for sum in (0..=r).rev() {
                mem[sum] = prefix[sum];
                if sum >= span {
                    mem[sum] = (mem[sum] - prefix[sum - span] + MOD) % MOD;
                }
            }
        }
        let mut result = 0i64;
        for &val in &mem[l..=r] {
            result = (result + val) % MOD;
        }
        result as i32
    }
}
