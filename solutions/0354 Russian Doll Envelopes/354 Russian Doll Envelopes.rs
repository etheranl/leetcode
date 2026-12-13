// @desc see:https://leetcode.com/problems/russian-doll-envelopes/description/

use std::cmp::Reverse;

impl Solution {
    pub fn max_envelopes(envelopes: Vec<Vec<i32>>) -> i32 {
        let mut envelopes = envelopes;

        envelopes.sort_unstable_by_key(|envelope| {
            let [w, h] = envelope.as_slice().try_into().unwrap();

            (w, Reverse(h))
        });

        let mut cache = Vec::with_capacity(envelopes.len());

        for height in envelopes.into_iter().map(|envelope| envelope[1]) {
            if let Err(index) = cache.binary_search(&height) {
                if let Some(value) = cache.get_mut(index) {
                    *value = height;
                } else {
                    cache.push(height);
                }
            }
        }

        cache.len() as _
    }
}
