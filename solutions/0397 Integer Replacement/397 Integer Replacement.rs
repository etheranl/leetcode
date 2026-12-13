// @desc see:https://leetcode.com/problems/integer-replacement/description/

use std::collections::HashMap;

impl Solution {
    fn helper(mut n: u32, cache: &mut HashMap<u32, u32>) -> u32 {
        let base = n.trailing_zeros();

        n >>= n.trailing_zeros();

        if n < 4 {
            base + n - 1
        } else if let Some(&value) = cache.get(&n) {
            base + value
        } else {
            let value = 1 + Self::helper(n - 1, cache).min(Self::helper(n + 1, cache));

            cache.insert(n, value);

            base + value
        }
    }

    pub fn integer_replacement(n: i32) -> i32 {
        Self::helper(n.cast_unsigned(), &mut HashMap::new()) as _
    }
}
