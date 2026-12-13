// @desc see:https://leetcode.com/problems/maximize-count-of-distinct-primes-after-split/description/

use std::collections::{BTreeSet, HashMap};

impl Solution {
    pub fn maximum_count(mut nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = nums.len();
        let mut max_val = 2usize;
        for &x in &nums {
            max_val = max_val.max(x as usize);
        }
        for q in &queries {
            max_val = max_val.max(q[1] as usize);
        }

        let mut is_prime = vec![true; max_val + 1];
        is_prime[0] = false;
        is_prime[1] = false;
        let mut i = 2usize;
        while i * i <= max_val {
            if is_prime[i] {
                let mut j = i * i;
                while j <= max_val {
                    is_prime[j] = false;
                    j += i;
                }
            }
            i += 1;
        }

        struct SegTree {
            split_cnt: usize,
            base: usize,
            tree: Vec<i32>,
            lazy: Vec<i32>,
        }

        impl SegTree {
            fn new(split_cnt: usize) -> Self {
                let base = if split_cnt > 1 {
                    split_cnt.next_power_of_two()
                } else {
                    1
                };
                Self {
                    split_cnt,
                    base,
                    tree: vec![0i32; base * 2],
                    lazy: vec![0i32; base],
                }
            }

            fn apply(&mut self, x: usize, delta: i32) {
                self.tree[x] += delta;
                if x < self.base {
                    self.lazy[x] += delta;
                }
            }

            fn pull(&mut self, mut x: usize) {
                while x > 1 {
                    x >>= 1;
                    let mx = self.tree[x << 1].max(self.tree[(x << 1) | 1]);
                    self.tree[x] = mx + self.lazy[x];
                }
            }

            fn range_add(&mut self, l: usize, r: usize, delta: i32) {
                if self.split_cnt == 0 || l > r {
                    return;
                }
                let mut l = l + self.base;
                let mut r = r + self.base;
                let l0 = l;
                let r0 = r;
                while l <= r {
                    if (l & 1) == 1 {
                        self.apply(l, delta);
                        l += 1;
                    }
                    if (r & 1) == 0 {
                        self.apply(r, delta);
                        r -= 1;
                    }
                    l >>= 1;
                    r >>= 1;
                }
                self.pull(l0);
                self.pull(r0);
            }

            fn max_val(&self) -> i32 {
                if self.split_cnt > 0 { self.tree[1] } else { 0 }
            }
        }

        fn insert_pos(
            p: i32,
            idx: usize,
            pos: &mut HashMap<i32, BTreeSet<usize>>,
            seg: &mut SegTree,
            distinct: &mut i32,
        ) {
            let set = pos.entry(p).or_default();
            if set.is_empty() {
                *distinct += 1;
            } else if set.len() >= 2 {
                let l = *set.first().unwrap();
                let r = *set.last().unwrap();
                seg.range_add(l, r - 1, -1);
            }
            set.insert(idx);
            if set.len() >= 2 {
                let l = *set.first().unwrap();
                let r = *set.last().unwrap();
                seg.range_add(l, r - 1, 1);
            }
        }

        fn remove_pos(
            p: i32,
            idx: usize,
            pos: &mut HashMap<i32, BTreeSet<usize>>,
            seg: &mut SegTree,
            distinct: &mut i32,
        ) {
            if let Some(set) = pos.get_mut(&p) {
                if set.len() >= 2 {
                    let l = *set.first().unwrap();
                    let r = *set.last().unwrap();
                    seg.range_add(l, r - 1, -1);
                }
                set.remove(&idx);
                if set.is_empty() {
                    *distinct -= 1;
                    pos.remove(&p);
                } else if set.len() >= 2 {
                    let l = *set.first().unwrap();
                    let r = *set.last().unwrap();
                    seg.range_add(l, r - 1, 1);
                }
            }
        }

        let mut seg = SegTree::new(n.saturating_sub(1));
        let mut pos: HashMap<i32, BTreeSet<usize>> = HashMap::new();
        let mut distinct = 0i32;

        for (idx, &x) in nums.iter().enumerate() {
            if is_prime[x as usize] {
                insert_pos(x, idx, &mut pos, &mut seg, &mut distinct);
            }
        }

        let mut ans = Vec::with_capacity(queries.len());
        for q in queries {
            let idx = q[0] as usize;
            let val = q[1];
            let old = nums[idx];
            if old != val {
                if is_prime[old as usize] {
                    remove_pos(old, idx, &mut pos, &mut seg, &mut distinct);
                }
                nums[idx] = val;
                if is_prime[val as usize] {
                    insert_pos(val, idx, &mut pos, &mut seg, &mut distinct);
                }
            }
            ans.push(distinct + seg.max_val());
        }

        ans
    }
}
