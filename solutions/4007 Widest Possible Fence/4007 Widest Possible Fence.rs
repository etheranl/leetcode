// @desc see:https://leetcode.com/problems/widest-possible-fence/description/

use std::collections::HashMap;

impl Solution {
    pub fn maximum_width(planks: Vec<i32>) -> i32 {
        let mut cnt: HashMap<i64, i32> = HashMap::new();
        for &x in &planks {
            *cnt.entry(x as i64).or_insert(0) += 1;
        }

        let mut t: HashMap<i64, i32> = HashMap::new();
        let mut ans = 0;

        for (&x, &v1) in &cnt {
            let e = t.entry(x).or_insert(0);
            *e += v1;
            ans = ans.max(*e);

            let e2 = t.entry(x * 2).or_insert(0);
            *e2 += v1 / 2;
            ans = ans.max(*e2);

            for (&y, &v2) in &cnt {
                if y > x {
                    let key = x + y;
                    let ek = t.entry(key).or_insert(0);
                    *ek += v1.min(v2);
                    ans = ans.max(*ek);
                }
            }
        }

        ans
    }
}
