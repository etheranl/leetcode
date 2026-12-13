// @desc see:https://leetcode.com/problems/find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows/description/

use std::cmp::Ordering;
use std::collections::BinaryHeap;

struct Item {
    sum: u32,
    indices: [u8; 40],
}

impl PartialEq for Item {
    fn eq(&self, other: &Self) -> bool {
        self.cmp(other) == Ordering::Equal
    }
}

impl Eq for Item {}

impl PartialOrd for Item {
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(self.cmp(other))
    }
}

impl Ord for Item {
    fn cmp(&self, other: &Self) -> Ordering {
        u32::cmp(&other.sum, &self.sum)
    }
}

impl Solution {
    pub fn kth_smallest(mat: Vec<Vec<i32>>, k: i32) -> i32 {
        let mat = mat.as_slice();

        assert!(mat.len() <= 40);

        let mut item = Item {
            sum: mat.iter().map(|row| row[0]).sum::<i32>().cast_unsigned(),
            indices: [0; 40],
        };

        let mut queue = BinaryHeap::new();

        for _ in 1..k.cast_unsigned() {
            for (i, row) in mat.iter().map(Vec::as_slice).enumerate() {
                let index = usize::from(item.indices[i]);

                if let Some(&new_value) = row.get(index + 1) {
                    item.indices[i] += 1;

                    queue.push(Item {
                        sum: (item.sum.cast_signed() - row[index] + new_value).cast_unsigned(),
                        indices: item.indices,
                    });

                    item.indices[i] -= 1;
                }

                if index != 0 {
                    break;
                }
            }

            item = queue.pop().unwrap();
        }

        item.sum.cast_signed()
    }
}
