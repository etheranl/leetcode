// @desc see:https://leetcode.com/problems/range-xor-queries-with-subarray-reversals/description/

impl Solution {
    pub fn get_results(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = nums.len();
        struct Treap {
            val: Vec<i32>,
            xor_sum: Vec<i32>,
            prior: Vec<u64>,
            sz: Vec<usize>,
            left: Vec<usize>,
            right: Vec<usize>,
            rev: Vec<bool>,
            seed: u64,
        }

        impl Treap {
            fn new(nums: &[i32]) -> (Self, usize) {
                let n = nums.len();
                let mut tr = Self {
                    val: vec![0; n + 1],
                    xor_sum: vec![0; n + 1],
                    prior: vec![0; n + 1],
                    sz: vec![0; n + 1],
                    left: vec![0; n + 1],
                    right: vec![0; n + 1],
                    rev: vec![false; n + 1],
                    seed: 88172645463325252u64,
                };
                let root = if n > 0 {
                    tr.build(nums, 0, n - 1)
                } else {
                    0
                };
                (tr, root)
            }

            fn next_rand(&mut self) -> u64 {
                let mut x = self.seed;
                x ^= x << 13;
                x ^= x >> 7;
                x ^= x << 17;
                self.seed = x;
                x
            }

            fn pull(&mut self, t: usize) {
                if t != 0 {
                    let l = self.left[t];
                    let r = self.right[t];
                    self.sz[t] = 1 + self.sz[l] + self.sz[r];
                    self.xor_sum[t] = self.val[t] ^ self.xor_sum[l] ^ self.xor_sum[r];
                }
            }

            fn push(&mut self, t: usize) {
                if t != 0 && self.rev[t] {
                    self.rev[t] = false;
                    let tmp = self.left[t];
                    self.left[t] = self.right[t];
                    self.right[t] = tmp;
                    let l = self.left[t];
                    let r = self.right[t];
                    if l != 0 {
                        self.rev[l] ^= true;
                    }
                    if r != 0 {
                        self.rev[r] ^= true;
                    }
                }
            }

            fn heapify(&mut self, mut t: usize) {
                while t != 0 {
                    let mut mx = t;
                    let l = self.left[t];
                    let r = self.right[t];
                    if l != 0 && self.prior[l] > self.prior[mx] {
                        mx = l;
                    }
                    if r != 0 && self.prior[r] > self.prior[mx] {
                        mx = r;
                    }
                    if mx == t {
                        break;
                    }
                    self.prior.swap(t, mx);
                    t = mx;
                }
            }

            fn build(&mut self, nums: &[i32], lo: usize, hi: usize) -> usize {
                let mid = (lo + hi) / 2;
                let id = mid + 1;
                self.val[id] = nums[mid];
                self.xor_sum[id] = nums[mid];
                self.prior[id] = self.next_rand();
                self.sz[id] = 1;
                if mid > lo {
                    self.left[id] = self.build(nums, lo, mid - 1);
                }
                if mid < hi {
                    self.right[id] = self.build(nums, mid + 1, hi);
                }
                self.heapify(id);
                self.pull(id);
                id
            }

            fn merge(&mut self, a: usize, b: usize) -> usize {
                if a == 0 {
                    return b;
                }
                if b == 0 {
                    return a;
                }
                if self.prior[a] > self.prior[b] {
                    self.push(a);
                    let ra = self.right[a];
                    self.right[a] = self.merge(ra, b);
                    self.pull(a);
                    a
                } else {
                    self.push(b);
                    let lb = self.left[b];
                    self.left[b] = self.merge(a, lb);
                    self.pull(b);
                    b
                }
            }

            fn split(&mut self, t: usize, k: usize) -> (usize, usize) {
                if t == 0 {
                    return (0, 0);
                }
                self.push(t);
                let ls = self.sz[self.left[t]];
                if k <= ls {
                    let lt = self.left[t];
                    let (a, b) = self.split(lt, k);
                    self.left[t] = b;
                    self.pull(t);
                    (a, t)
                } else {
                    let rt = self.right[t];
                    let (a, b) = self.split(rt, k - ls - 1);
                    self.right[t] = a;
                    self.pull(t);
                    (t, b)
                }
            }
        }

        let _ = n;
        let (mut tr, mut root) = Treap::new(&nums);
        let mut res = Vec::new();
        for q in queries {
            if q[0] == 1 {
                let pos = q[1] as usize;
                let (t1, t23) = tr.split(root, pos);
                let (t2, t3) = tr.split(t23, 1);
                tr.val[t2] = q[2];
                tr.pull(t2);
                let t12 = tr.merge(t1, t2);
                root = tr.merge(t12, t3);
            } else if q[0] == 2 {
                let l = q[1] as usize;
                let r = q[2] as usize;
                let (t1, t23) = tr.split(root, l);
                let (t2, t3) = tr.split(t23, r - l + 1);
                res.push(tr.xor_sum[t2]);
                let t12 = tr.merge(t1, t2);
                root = tr.merge(t12, t3);
            } else {
                let l = q[1] as usize;
                let r = q[2] as usize;
                let (t1, t23) = tr.split(root, l);
                let (t2, t3) = tr.split(t23, r - l + 1);
                if t2 != 0 {
                    tr.rev[t2] ^= true;
                }
                let t12 = tr.merge(t1, t2);
                root = tr.merge(t12, t3);
            }
        }
        res
    }
}
