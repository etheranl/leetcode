// @desc see:https://leetcode.com/problems/furthest-building-you-can-reach/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn furthest_building(heights: Vec<i32>, bricks: i32, ladders: i32) -> i32 {
        let mut bricks = bricks;
        let ladders = ladders.cast_unsigned() as usize;
        let mut ladder_candidates = BinaryHeap::new();
        let mut prev = i32::MAX;
        let mut i = -1;

        for height in heights {
            if height > prev {
                ladder_candidates.push(Reverse(height - prev));

                if ladder_candidates.len() > ladders {
                    let Reverse(min_diff) = ladder_candidates.pop().unwrap();

                    if min_diff > bricks {
                        return i;
                    }

                    bricks -= min_diff;
                }
            }

            prev = height;
            i += 1;
        }

        i
    }
}
