// @desc see:https://leetcode.com/problems/smallest-unique-subarray/description/

use std::collections::HashMap;

impl Solution {
    pub fn smallest_unique_subarray(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut names = vec![nums];
        let mut half = 1usize;
        while 2 * half <= n {
            let mut ids: HashMap<(i32, i32), i32> = HashMap::new();
            let block = names.last().unwrap();
            let mut whole = Vec::with_capacity(block.len() - half);
            for i in half..block.len() {
                let pair = (block[i - half], block[i]);
                let next_id = ids.len() as i32;
                let id = *ids.entry(pair).or_insert(next_id);
                whole.push(id);
            }
            names.push(whole);
            half *= 2;
        }

        let found = |length: usize| -> bool {
            let k = (usize::BITS - length.leading_zeros() - 1) as usize;
            let block = &names[k];
            let shift = length - (1usize << k);
            let mut count: HashMap<(i32, i32), i32> = HashMap::new();
            for i in shift..block.len() {
                *count.entry((block[i - shift], block[i])).or_insert(0) += 1;
            }
            count.values().any(|&c| c == 1)
        };

        let mut lo = 1usize;
        let mut hi = n;
        while lo < hi {
            let mid = lo + (hi - lo) / 2;
            if found(mid) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        lo as i32
    }
}
