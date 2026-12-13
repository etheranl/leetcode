// @desc see:https://leetcode.com/problems/subarrays-with-k-different-integers/description/

use std::cmp::Ordering;
use std::collections::HashMap;
use std::collections::hash_map::{Entry, OccupiedEntry};

impl Solution {
    fn unwrap_occupied<K, V>(entry: Entry<K, V>) -> OccupiedEntry<K, V> {
        match entry {
            Entry::Occupied(entry) => entry,
            Entry::Vacant(_) => unreachable!(),
        }
    }

    fn fetch_add(value: &mut usize) -> usize {
        let result = *value;

        *value += 1;

        result
    }

    pub fn subarrays_with_k_distinct(nums: Vec<i32>, k: i32) -> i32 {
        let k = k as usize;
        let mut result = 0;
        let mut window = HashMap::<_, (u16, u16)>::new();
        let mut min_start = 0;
        let mut max_start = 0;

        for &num in &nums {
            window
                .entry(num)
                .and_modify(|count| {
                    count.0 += 1;
                    count.1 += 1;
                })
                .or_insert((1, 1));

            match window.len().cmp(&k) {
                Ordering::Less => {}
                Ordering::Equal => {
                    loop {
                        let entry = Self::unwrap_occupied(window.entry(nums[max_start]));

                        if entry.get().1 == 1 {
                            break;
                        }

                        entry.into_mut().1 -= 1;
                        max_start += 1;
                    }

                    result += max_start - min_start + 1;
                }
                Ordering::Greater => {
                    loop {
                        let entry = Self::unwrap_occupied(window.entry(nums[Self::fetch_add(&mut min_start)]));

                        if entry.get().0 == 1 {
                            entry.remove();

                            break;
                        }

                        entry.into_mut().0 -= 1;
                    }

                    loop {
                        match window.entry(nums[max_start]) {
                            Entry::Occupied(entry) => {
                                if entry.get().1 == 1 {
                                    break;
                                }

                                entry.into_mut().1 -= 1;
                                max_start += 1;
                            }
                            Entry::Vacant(_) => max_start += 1,
                        }
                    }

                    result += max_start - min_start + 1;
                }
            }
        }

        result as _
    }
}
