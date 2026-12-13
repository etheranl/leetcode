// @desc see:https://leetcode.com/problems/minimum-operations-to-make-elements-within-k-subarrays-equal/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn min_operations(nums: Vec<i32>, x: i32, k: i32) -> i64 {
        struct MedianCost {
            l: BTreeMap<i32, usize>,
            r: BTreeMap<i32, usize>,
            n1: usize,
            n2: usize,
            s1: i64,
            s2: i64,
        }

        impl MedianCost {
            fn new() -> Self {
                Self {
                    l: BTreeMap::new(),
                    r: BTreeMap::new(),
                    n1: 0,
                    n2: 0,
                    s1: 0,
                    s2: 0,
                }
            }

            fn insert_to(map: &mut BTreeMap<i32, usize>, val: i32) {
                *map.entry(val).or_insert(0) += 1;
            }

            fn remove_from(map: &mut BTreeMap<i32, usize>, val: i32) {
                if let Some(c) = map.get_mut(&val) {
                    if *c == 1 {
                        map.remove(&val);
                    } else {
                        *c -= 1;
                    }
                }
            }

            fn adjust(&mut self) {
                while self.n1 > self.n2 + 1 {
                    let v = *self.l.last_key_value().unwrap().0;
                    Self::remove_from(&mut self.l, v);
                    self.n1 -= 1;
                    self.s1 -= v as i64;
                    Self::insert_to(&mut self.r, v);
                    self.n2 += 1;
                    self.s2 += v as i64;
                }
                while self.n2 > self.n1 {
                    let v = *self.r.first_key_value().unwrap().0;
                    Self::remove_from(&mut self.r, v);
                    self.n2 -= 1;
                    self.s2 -= v as i64;
                    Self::insert_to(&mut self.l, v);
                    self.n1 += 1;
                    self.s1 += v as i64;
                }
            }

            fn add(&mut self, val: i32) {
                Self::insert_to(&mut self.r, val);
                self.n2 += 1;
                self.s2 += val as i64;

                let y = *self.r.first_key_value().unwrap().0;
                Self::remove_from(&mut self.r, y);
                self.n2 -= 1;
                self.s2 -= y as i64;

                Self::insert_to(&mut self.l, y);
                self.n1 += 1;
                self.s1 += y as i64;
                self.adjust();
            }

            fn remove(&mut self, val: i32) {
                if self.l.contains_key(&val) {
                    Self::remove_from(&mut self.l, val);
                    self.n1 -= 1;
                    self.s1 -= val as i64;
                } else {
                    Self::remove_from(&mut self.r, val);
                    self.n2 -= 1;
                    self.s2 -= val as i64;
                }
                self.adjust();
            }

            fn query(&self) -> i64 {
                let mid = *self.l.last_key_value().unwrap().0 as i64;
                (self.n1 as i64) * mid - self.s1 + self.s2 - (self.n2 as i64) * mid
            }
        }

        let n = nums.len();
        let x = x as usize;
        let k = k as usize;
        const INF: i64 = i64::MAX / 4;

        let mut f = vec![vec![INF; k + 1]; n + 1];
        f[0][0] = 0;

        let mut mc = MedianCost::new();
        for i in 1..=n {
            mc.add(nums[i - 1]);
            let w = mc.query();
            for j in 0..=k {
                f[i][j] = f[i - 1][j];
                if j > 0 && i >= x {
                    f[i][j] = f[i][j].min(f[i - x][j - 1] + w);
                }
            }
            if i >= x {
                mc.remove(nums[i - x]);
            }
        }

        f[n][k]
    }
}
