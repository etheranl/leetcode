// @desc see:https://leetcode.com/problems/amount-of-new-area-painted-each-day/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn amount_painted(paint: Vec<Vec<i32>>) -> Vec<i32> {
        let mut intervals: BTreeMap<i32, i32> = BTreeMap::new();
        let mut ans = Vec::with_capacity(paint.len());
        for p in paint {
            let start = p[0];
            let end = p[1];
            let mut left = start;
            let mut right = end;
            let mut pos = start;
            let mut painted = 0;

            if let Some((&l, &r)) = intervals.range(..=start).next_back() {
                if r >= start {
                    left = l;
                    right = right.max(r);
                    pos = r;
                    intervals.remove(&l);
                }
            }

            if pos < end {
                let overlapping: Vec<(i32, i32)> =
                    intervals.range(pos..end).map(|(&l, &r)| (l, r)).collect();
                for (l, r) in overlapping {
                    if l > pos {
                        painted += l - pos;
                    }
                    pos = pos.max(r);
                    right = right.max(r);
                    intervals.remove(&l);
                }
                if end > pos {
                    painted += end - pos;
                }
            }

            intervals.insert(left, right);
            ans.push(painted);
        }
        ans
    }
}
