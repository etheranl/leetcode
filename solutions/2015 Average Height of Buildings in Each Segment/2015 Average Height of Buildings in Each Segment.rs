// @desc see:https://leetcode.com/problems/average-height-of-buildings-in-each-segment/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn average_height_of_buildings(buildings: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let mut events: BTreeMap<i32, (i64, i64)> = BTreeMap::new();
        for b in buildings {
            let (start, end, h) = (b[0], b[1], b[2] as i64);
            let e1 = events.entry(start).or_insert((0, 0));
            e1.0 += 1;
            e1.1 += h;
            let e2 = events.entry(end).or_insert((0, 0));
            e2.0 -= 1;
            e2.1 -= h;
        }
        let mut sum_h = 0i64;
        let mut cnt = 0i64;
        let mut last = -1;
        let mut ans: Vec<Vec<i32>> = Vec::new();
        for (k, (dc, dh)) in events {
            if cnt > 0 {
                let avg = (sum_h / cnt) as i32;
                if let Some(prev) = ans.last_mut()
                    && prev[2] == avg
                    && prev[1] == last
                {
                    prev[1] = k;
                } else {
                    ans.push(vec![last, k, avg]);
                }
            }
            cnt += dc;
            sum_h += dh;
            last = k;
        }
        ans
    }
}
