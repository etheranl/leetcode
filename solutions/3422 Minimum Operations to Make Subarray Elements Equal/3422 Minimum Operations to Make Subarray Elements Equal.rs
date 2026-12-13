// @desc see:https://leetcode.com/problems/minimum-operations-to-make-subarray-elements-equal/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn min_operations(nums: Vec<i32>, k: i32) -> i64 {
        fn add(st: &mut BTreeMap<i32, usize>, x: i32, delta: isize) {
            let entry = st.entry(x).or_insert(0);
            let next = (*entry as isize) + delta;
            if next <= 0 {
                st.remove(&x);
            } else {
                *entry = next as usize;
            }
        }

        let k = k as usize;
        let mut l: BTreeMap<i32, usize> = BTreeMap::new();
        let mut r: BTreeMap<i32, usize> = BTreeMap::new();
        let (mut s1, mut s2, mut sz1, mut sz2) = (0i64, 0i64, 0i64, 0i64);
        let mut ans = i64::MAX;

        for (i, &x) in nums.iter().enumerate() {
            add(&mut l, x, 1);
            s1 += x as i64;
            let y = *l.keys().next_back().unwrap();
            add(&mut l, y, -1);
            s1 -= y as i64;
            add(&mut r, y, 1);
            s2 += y as i64;
            sz2 += 1;

            if sz2 - sz1 > 1 {
                let y = *r.keys().next().unwrap();
                add(&mut r, y, -1);
                s2 -= y as i64;
                sz2 -= 1;
                add(&mut l, y, 1);
                s1 += y as i64;
                sz1 += 1;
            }

            if i + 1 >= k {
                let j = i + 1 - k;
                let med = *r.keys().next().unwrap() as i64;
                ans = ans.min(s2 - med * sz2 + med * sz1 - s1);
                let out = nums[j];
                if r.contains_key(&out) {
                    add(&mut r, out, -1);
                    s2 -= out as i64;
                    sz2 -= 1;
                } else {
                    add(&mut l, out, -1);
                    s1 -= out as i64;
                    sz1 -= 1;
                }
            }
        }
        ans
    }
}
