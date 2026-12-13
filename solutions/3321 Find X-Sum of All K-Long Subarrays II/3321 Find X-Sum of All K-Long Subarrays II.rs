// @desc see:https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-ii/description/

use std::collections::{BTreeSet, HashMap};

impl Solution {
    pub fn find_x_sum(nums: Vec<i32>, k: i32, x: i32) -> Vec<i64> {
        let k = k as usize;
        let x = x as usize;
        let mut l: BTreeSet<(i32, i32)> = BTreeSet::new();
        let mut r: BTreeSet<(i32, i32)> = BTreeSet::new();
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        let mut sum = 0i64;

        let add = |v: i32,
                   cnt: &HashMap<i32, i32>,
                   l: &mut BTreeSet<(i32, i32)>,
                   r: &mut BTreeSet<(i32, i32)>,
                   sum: &mut i64| {
            let c = *cnt.get(&v).unwrap_or(&0);
            if c == 0 {
                return;
            }
            let p = (c, v);
            if let Some(&min_l) = l.first() {
                if min_l < p {
                    *sum += (p.0 as i64) * (p.1 as i64);
                    l.insert(p);
                    return;
                }
            }
            r.insert(p);
        };

        let remove = |v: i32,
                      cnt: &HashMap<i32, i32>,
                      l: &mut BTreeSet<(i32, i32)>,
                      r: &mut BTreeSet<(i32, i32)>,
                      sum: &mut i64| {
            let c = *cnt.get(&v).unwrap_or(&0);
            if c == 0 {
                return;
            }
            let p = (c, v);
            if l.remove(&p) {
                *sum -= (p.0 as i64) * (p.1 as i64);
            } else {
                r.remove(&p);
            }
        };

        let n = nums.len();
        let mut ans = Vec::with_capacity(n - k + 1);
        for (i, &v) in nums.iter().enumerate() {
            remove(v, &cnt, &mut l, &mut r, &mut sum);
            *cnt.entry(v).or_insert(0) += 1;
            add(v, &cnt, &mut l, &mut r, &mut sum);

            if i + 1 < k {
                continue;
            }
            let j = i + 1 - k;

            while !r.is_empty() && l.len() < x {
                let p = r.pop_last().unwrap();
                sum += (p.0 as i64) * (p.1 as i64);
                l.insert(p);
            }
            while l.len() > x {
                let p = l.pop_first().unwrap();
                sum -= (p.0 as i64) * (p.1 as i64);
                r.insert(p);
            }
            ans.push(sum);

            let out = nums[j];
            remove(out, &cnt, &mut l, &mut r, &mut sum);
            *cnt.entry(out).or_insert(0) -= 1;
            add(out, &cnt, &mut l, &mut r, &mut sum);
        }
        ans
    }
}
