// @desc see:https://leetcode.com/problems/booking-concert-tickets-in-groups/description/

struct BookMyShow {
    n: usize,
    m: i64,
    sum: Vec<i64>,
    max_val: Vec<i64>,
}

impl BookMyShow {
    fn new(n: i32, m: i32) -> Self {
        let n = n as usize;
        let m = m as i64;
        let mut bm = Self {
            n,
            m,
            sum: vec![0; n * 4 + 4],
            max_val: vec![0; n * 4 + 4],
        };
        bm.build(1, 0, n - 1);
        bm
    }

    fn build(&mut self, u: usize, l: usize, r: usize) {
        if l == r {
            self.sum[u] = self.m;
            self.max_val[u] = self.m;
            return;
        }
        let mid = (l + r) / 2;
        self.build(u * 2, l, mid);
        self.build(u * 2 + 1, mid + 1, r);
        self.sum[u] = self.sum[u * 2] + self.sum[u * 2 + 1];
        self.max_val[u] = self.max_val[u * 2].max(self.max_val[u * 2 + 1]);
    }

    fn update(&mut self, u: usize, l: usize, r: usize, idx: usize, val: i64) {
        if l == r {
            self.sum[u] = val;
            self.max_val[u] = val;
            return;
        }
        let mid = (l + r) / 2;
        if idx <= mid {
            self.update(u * 2, l, mid, idx, val);
        } else {
            self.update(u * 2 + 1, mid + 1, r, idx, val);
        }
        self.sum[u] = self.sum[u * 2] + self.sum[u * 2 + 1];
        self.max_val[u] = self.max_val[u * 2].max(self.max_val[u * 2 + 1]);
    }

    fn query_sum(&self, u: usize, l: usize, r: usize, ql: usize, qr: usize) -> i64 {
        if ql <= l && r <= qr {
            return self.sum[u];
        }
        let mid = (l + r) / 2;
        let mut res = 0;
        if ql <= mid {
            res += self.query_sum(u * 2, l, mid, ql, qr);
        }
        if qr > mid {
            res += self.query_sum(u * 2 + 1, mid + 1, r, ql, qr);
        }
        res
    }

    fn query_first(&self, u: usize, l: usize, r: usize, qr: usize, k: i64) -> Option<usize> {
        if self.max_val[u] < k {
            return None;
        }
        if l == r {
            return Some(l);
        }
        let mid = (l + r) / 2;
        if self.max_val[u * 2] >= k {
            return self.query_first(u * 2, l, mid, qr, k);
        }
        if qr > mid {
            return self.query_first(u * 2 + 1, mid + 1, r, qr, k);
        }
        None
    }

    fn gather(&mut self, k: i32, max_row: i32) -> Vec<i32> {
        let k = k as i64;
        let qr = max_row as usize;
        let Some(row) = self.query_first(1, 0, self.n - 1, qr, k) else {
            return vec![];
        };
        let avail = self.query_sum(1, 0, self.n - 1, row, row);
        let col = (self.m - avail) as i32;
        self.update(1, 0, self.n - 1, row, avail - k);
        vec![row as i32, col]
    }

    fn scatter(&mut self, k: i32, max_row: i32) -> bool {
        let mut need = k as i64;
        let qr = max_row as usize;
        if self.query_sum(1, 0, self.n - 1, 0, qr) < need {
            return false;
        }
        let Some(mut row) = self.query_first(1, 0, self.n - 1, qr, 1) else {
            return false;
        };
        while need > 0 && row <= qr {
            let avail = self.query_sum(1, 0, self.n - 1, row, row);
            if avail >= need {
                self.update(1, 0, self.n - 1, row, avail - need);
                return true;
            }
            need -= avail;
            self.update(1, 0, self.n - 1, row, 0);
            row += 1;
        }
        true
    }
}
