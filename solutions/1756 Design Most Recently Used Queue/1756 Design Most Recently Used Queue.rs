// @desc see:https://leetcode.com/problems/design-most-recently-used-queue/description/

struct BinaryIndexedTree {
    n: usize,
    c: Vec<i32>,
}

impl BinaryIndexedTree {
    fn new(n: usize) -> Self {
        Self {
            n,
            c: vec![0; n + 1],
        }
    }

    fn update(&mut self, mut x: usize, delta: i32) {
        while x <= self.n {
            self.c[x] += delta;
            x += x & x.wrapping_neg();
        }
    }

    fn query(&self, mut x: usize) -> i32 {
        let mut s = 0;
        while x > 0 {
            s += self.c[x];
            x -= x & x.wrapping_neg();
        }
        s
    }
}

pub struct MRUQueue {
    q: Vec<i32>,
    tree: BinaryIndexedTree,
}

impl MRUQueue {
    pub fn new(n: i32) -> Self {
        let n = n as usize;
        let mut q = vec![0; n + 1];
        for i in 1..=n {
            q[i] = i as i32;
        }
        Self {
            q,
            tree: BinaryIndexedTree::new(n + 2010),
        }
    }

    pub fn fetch(&mut self, k: i32) -> i32 {
        let mut l = 1usize;
        let mut r = self.q.len();
        while l < r {
            let mid = l + (r - l) / 2;
            if (mid as i32) - self.tree.query(mid) >= k {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        let x = self.q[l];
        self.q.push(x);
        self.tree.update(l, 1);
        x
    }
}
