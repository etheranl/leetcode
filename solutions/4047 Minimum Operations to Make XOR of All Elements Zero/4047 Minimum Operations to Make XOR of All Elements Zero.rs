// @desc see:https://leetcode.com/problems/minimum-operations-to-make-xor-of-all-elements-zero/description/

use std::collections::HashSet;

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let mut total = 0;
        let mut max_val = 0;
        let mut nums_set = HashSet::new();
        for &x in &nums {
            total ^= x;
            if x > max_val {
                max_val = x;
            }
            nums_set.insert(x);
        }
        if total == 0 {
            return 0;
        }
        if nums_set.len() == 1 {
            return -1;
        }

        let vals: Vec<i32> = nums_set.into_iter().collect();
        let bits = 32 - (max_val as u32).leading_zeros();
        let limit = 1usize << bits;
        let mut lookup = vec![false; limit];
        let mut left = HashSet::from([0]);
        let mut right = HashSet::from([total]);
        let mut steps = 0usize;

        while !left.is_empty() {
            if left.len() > right.len() {
                std::mem::swap(&mut left, &mut right);
            }
            for &x in &left {
                if right.contains(&x) {
                    return if steps != nums.len() {
                        steps as i32
                    } else {
                        -1
                    };
                }
                lookup[x as usize] = true;
            }
            let mut next_left = HashSet::new();
            for &x in &left {
                for &v in &vals {
                    let nx = x ^ v;
                    if !lookup[nx as usize] {
                        next_left.insert(nx);
                    }
                }
            }
            left = next_left;
            steps += 1;
        }

        -1
    }
}
