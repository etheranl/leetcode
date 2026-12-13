// @desc see:https://leetcode.com/problems/alternating-groups-iii/description/

impl Solution {
    pub fn number_of_alternating_groups(mut colors: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = colors.len();
        let mut max_bit = 1usize;
        while (max_bit << 1) <= n {
            max_bit <<= 1;
        }

        struct FenwickState {
            n: usize,
            max_bit: usize,
            bit1: Vec<i32>,
            bit2: Vec<i32>,
            set_tree: Vec<i32>,
            total_breaks: usize,
        }

        impl FenwickState {
            fn add(tree: &mut [i32], mut i: usize, val: i32) {
                while i < tree.len() {
                    tree[i] += val;
                    i += i & i.wrapping_neg();
                }
            }

            fn sum(tree: &[i32], mut i: usize) -> i32 {
                let mut s = 0;
                while i > 0 {
                    s += tree[i];
                    i -= i & i.wrapping_neg();
                }
                s
            }

            fn kth(&self, mut k: i32) -> usize {
                let mut idx = 0;
                let mut b = self.max_bit;
                while b > 0 {
                    let next = idx + b;
                    if next <= self.n && self.set_tree[next] < k {
                        idx = next;
                        k -= self.set_tree[next];
                    }
                    b >>= 1;
                }
                idx + 1
            }

            fn update(&mut self, i: usize, d: i32) {
                if d == 1 {
                    Self::add(&mut self.set_tree, i + 1, 1);
                    self.total_breaks += 1;
                    if self.total_breaks == 1 {
                        Self::add(&mut self.bit1, self.n, 1);
                        Self::add(&mut self.bit2, self.n, self.n as i32);
                        return;
                    }
                }
                if self.total_breaks != 1 {
                    let rank = Self::sum(&self.set_tree, i + 1) as usize;
                    let prv = if rank == 1 {
                        self.kth(self.total_breaks as i32)
                    } else {
                        self.kth((rank - 1) as i32)
                    } - 1;
                    let nxt = if rank == self.total_breaks {
                        self.kth(1)
                    } else {
                        self.kth((rank + 1) as i32)
                    } - 1;
                    let l_old = (nxt + self.n - prv - 1) % self.n + 1;
                    let l1 = (i + self.n - prv) % self.n;
                    let l2 = (nxt + self.n - i) % self.n;
                    Self::add(&mut self.bit1, l_old, -d);
                    Self::add(&mut self.bit2, l_old, -d * l_old as i32);
                    Self::add(&mut self.bit1, l1, d);
                    Self::add(&mut self.bit2, l1, d * l1 as i32);
                    Self::add(&mut self.bit1, l2, d);
                    Self::add(&mut self.bit2, l2, d * l2 as i32);
                }
                if d == -1 {
                    if self.total_breaks == 1 {
                        Self::add(&mut self.bit1, self.n, -1);
                        Self::add(&mut self.bit2, self.n, -(self.n as i32));
                    }
                    Self::add(&mut self.set_tree, i + 1, -1);
                    self.total_breaks -= 1;
                }
            }
        }

        let mut st = FenwickState {
            n,
            max_bit,
            bit1: vec![0; n + 1],
            bit2: vec![0; n + 1],
            set_tree: vec![0; n + 1],
            total_breaks: 0,
        };

        for i in 0..n {
            if colors[i] == colors[(i + 1) % n] {
                st.update(i, 1);
            }
        }

        let mut res = Vec::new();
        for q in queries {
            if q[0] == 1 {
                let l = q[1] as usize;
                if st.total_breaks == 0 {
                    res.push(n as i32);
                } else {
                    let cnt = FenwickState::sum(&st.bit1, n) - FenwickState::sum(&st.bit1, l - 1);
                    let sum = FenwickState::sum(&st.bit2, n) - FenwickState::sum(&st.bit2, l - 1);
                    res.push(sum - (l as i32 - 1) * cnt);
                }
            } else {
                let i = q[1] as usize;
                let c = q[2];
                if colors[i] == c {
                    continue;
                }
                colors[i] = c;
                let prev = (i + n - 1) % n;
                let next = (i + 1) % n;
                st.update(prev, if colors[i] == colors[prev] { 1 } else { -1 });
                st.update(i, if colors[i] == colors[next] { 1 } else { -1 });
            }
        }
        res
    }
}
