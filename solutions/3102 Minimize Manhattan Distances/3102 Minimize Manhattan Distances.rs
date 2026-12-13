// @desc see:https://leetcode.com/problems/minimize-manhattan-distances/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn minimum_distance(points: Vec<Vec<i32>>) -> i32 {
        let mut st1: BTreeMap<i64, i32> = BTreeMap::new();
        let mut st2: BTreeMap<i64, i32> = BTreeMap::new();

        let update = |st: &mut BTreeMap<i64, i32>, x: i64, delta: i32| {
            let c = st.get(&x).copied().unwrap_or(0) + delta;
            if c == 0 {
                st.remove(&x);
            } else {
                st.insert(x, c);
            }
        };

        for p in &points {
            let (x, y) = (p[0] as i64, p[1] as i64);
            update(&mut st1, x + y, 1);
            update(&mut st2, x - y, 1);
        }

        let mut ans = i64::MAX;
        for p in &points {
            let (x, y) = (p[0] as i64, p[1] as i64);
            update(&mut st1, x + y, -1);
            update(&mut st2, x - y, -1);

            let d1 = st1.last_key_value().unwrap().0 - st1.first_key_value().unwrap().0;
            let d2 = st2.last_key_value().unwrap().0 - st2.first_key_value().unwrap().0;
            ans = ans.min(d1.max(d2));

            update(&mut st1, x + y, 1);
            update(&mut st2, x - y, 1);
        }
        ans as i32
    }
}
