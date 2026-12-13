// @desc see:https://leetcode.com/problems/maximum-star-sum-of-a-graph/description/

use std::cmp::Reverse;
use std::ops::Add;

impl Solution {
    pub fn max_star_sum(vals: Vec<i32>, edges: Vec<Vec<i32>>, k: i32) -> i32 {
        let k = k.cast_unsigned() as usize;
        let mut nodes = vec![Vec::new(); vals.len()];

        for edge in edges {
            let (from, to) = <(_, _)>::from(<[_; 2]>::map(edge.try_into().ok().unwrap(), |x| {
                x.cast_unsigned() as usize
            }));

            for (left, right) in [(from, to), (to, from)] {
                let node = &mut nodes[left];
                let right_val = vals[right];

                if right_val > 0 {
                    node.push(right_val);
                }
            }
        }

        vals.into_iter()
            .zip(nodes)
            .fold(i32::MIN, |result, (val, mut neighbors)| {
                if neighbors.len() > k {
                    neighbors.select_nth_unstable_by_key(k, |&x| Reverse(x.cast_unsigned()));
                    neighbors.truncate(k);
                }

                result.max(neighbors.into_iter().fold(val, i32::add))
            })
    }
}
