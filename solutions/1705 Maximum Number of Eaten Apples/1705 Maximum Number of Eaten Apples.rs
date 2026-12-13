// @desc see:https://leetcode.com/problems/maximum-number-of-eaten-apples/description/

use std::cmp::Ordering;
use std::collections::BinaryHeap;
use std::collections::binary_heap::PeekMut;

struct Item {
    deadline: u16,
    count: u16,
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
        other.deadline.cmp(&self.deadline)
    }
}

impl Solution {
    pub fn eaten_apples(apples: Vec<i32>, days: Vec<i32>) -> i32 {
        let mut queue = BinaryHeap::new();
        let mut result = 0;
        let mut i = 0;

        for (count, day) in apples.into_iter().zip(days) {
            queue.push(Item {
                deadline: i + day as u16,
                count: count as _,
            });

            while let Some(mut top) = queue.peek_mut() {
                if i < top.deadline {
                    result += 1;

                    if top.count == 1 {
                        PeekMut::pop(top);
                    } else {
                        top.count -= 1;
                    }

                    break;
                }

                PeekMut::pop(top);
            }

            i += 1;
        }

        while let Some(top) = queue.pop() {
            let count = top.count.min(top.deadline - i);

            result += i32::from(count);

            i += count;
        }

        result
    }
}
