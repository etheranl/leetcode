// @desc see:https://leetcode.com/problems/minimum-operations-to-make-the-array-k-increasing/description/

use std::num::NonZeroUsize;

impl Solution {
    pub fn k_increasing(arr: Vec<i32>, k: i32) -> i32 {
        let k = NonZeroUsize::new(k.cast_unsigned() as _).unwrap();
        let mut lengths = Vec::new();
        let mut iter = arr.iter();
        let mut result = 0;

        for _ in 0..k.get() {
            let iter_2 = iter.clone().step_by(k.get());

            result += iter_2.len() as u32;

            for &num in iter_2 {
                let num = num.cast_unsigned();
                let i = lengths.partition_point(|&x| x <= num);

                if let Some(value) = lengths.get_mut(i) {
                    *value = num;
                } else {
                    lengths.push(num);
                }
            }

            result -= lengths.len() as u32;
            lengths.clear();
            iter.next();
        }

        result as _
    }
}
