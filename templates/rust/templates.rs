// Zero-dependency Rust (2024 edition) algorithm templates for LeetCode & interviews.
// Run built-in tests: rustc --edition=2024 --test templates/rust/templates.rs -o /tmp/rs_tpl && /tmp/rs_tpl
#![allow(dead_code)]

use std::cmp::Reverse;
use std::collections::BinaryHeap;

// --- 1. Disjoint Set Union (Path Compression + Union by Size) ---

pub struct Dsu {
    parent: Vec<usize>,
    size: Vec<usize>,
    pub components: usize,
}

impl Dsu {
    pub fn new(n: usize) -> Self {
        Self {
            parent: (0..n).collect(),
            size: vec![1; n],
            components: n,
        }
    }

    pub fn find(&mut self, mut x: usize) -> usize {
        let mut r = x;
        while self.parent[r] != r {
            r = self.parent[r];
        }
        while self.parent[x] != r {
            let nxt = self.parent[x];
            self.parent[x] = r;
            x = nxt;
        }
        r
    }

    pub fn union(&mut self, a: usize, b: usize) -> bool {
        let (mut ra, mut rb) = (self.find(a), self.find(b));
        if ra == rb {
            return false;
        }
        if self.size[ra] < self.size[rb] {
            std::mem::swap(&mut ra, &mut rb);
        }
        self.parent[rb] = ra;
        self.size[ra] += self.size[rb];
        self.components -= 1;
        true
    }
}

// --- 2. Fenwick Tree (Binary Indexed Tree, 1-indexed) ---

pub struct Fenwick {
    bit: Vec<i64>,
}

impl Fenwick {
    pub fn new(n: usize) -> Self {
        Self { bit: vec![0; n + 1] }
    }

    pub fn add(&mut self, mut i: usize, delta: i64) {
        while i < self.bit.len() {
            self.bit[i] += delta;
            i += i & i.wrapping_neg();
        }
    }

    pub fn prefix_sum(&self, mut i: usize) -> i64 {
        let mut s = 0;
        while i > 0 {
            s += self.bit[i];
            i -= i & i.wrapping_neg();
        }
        s
    }

    pub fn range_sum(&self, l: usize, r: usize) -> i64 {
        if l > r {
            0
        } else {
            self.prefix_sum(r) - self.prefix_sum(l - 1)
        }
    }
}

// --- 3. Iterative Segment Tree ---

pub struct SegTree<T, F> {
    n: usize,
    tree: Vec<T>,
    identity: T,
    merge: F,
}

impl<T: Copy, F: Fn(T, T) -> T> SegTree<T, F> {
    pub fn new(arr: &[T], identity: T, merge: F) -> Self {
        let n = arr.len();
        let mut tree = vec![identity; 2 * n];
        tree[n..2 * n].copy_from_slice(arr);
        for i in (1..n).rev() {
            tree[i] = merge(tree[i << 1], tree[(i << 1) | 1]);
        }
        Self { n, tree, identity, merge }
    }

    pub fn update(&mut self, i: usize, val: T) {
        let mut p = i + self.n;
        self.tree[p] = val;
        p >>= 1;
        while p > 0 {
            self.tree[p] = (self.merge)(self.tree[p << 1], self.tree[(p << 1) | 1]);
            p >>= 1;
        }
    }

    pub fn query(&self, mut l: usize, mut r: usize) -> T {
        let (mut res_l, mut res_r) = (self.identity, self.identity);
        l += self.n;
        r += self.n;
        while l <= r {
            if l & 1 == 1 {
                res_l = (self.merge)(res_l, self.tree[l]);
                l += 1;
            }
            if r & 1 == 0 {
                res_r = (self.merge)(self.tree[r], res_r);
                if r == 0 {
                    break;
                }
                r -= 1;
            }
            l >>= 1;
            r >>= 1;
        }
        (self.merge)(res_l, res_r)
    }
}

// --- 4. Dijkstra Shortest Path ---

pub fn dijkstra(n: usize, adj: &[Vec<(usize, i64)>], src: usize) -> Vec<i64> {
    let mut dist = vec![i64::MAX; n];
    dist[src] = 0;
    let mut pq = BinaryHeap::new();
    pq.push(Reverse((0i64, src)));
    while let Some(Reverse((d, u))) = pq.pop() {
        if d > dist[u] {
            continue;
        }
        for &(v, w) in &adj[u] {
            let nd = d + w;
            if nd < dist[v] {
                dist[v] = nd;
                pq.push(Reverse((nd, v)));
            }
        }
    }
    dist
}

// --- 5. Modular Power & Prime Sieve ---

pub const MOD: i64 = 1_000_000_007;

pub fn mod_pow(mut base: i64, mut exp: i64, modulo: i64) -> i64 {
    let mut res = 1i64;
    base = base.rem_euclid(modulo);
    while exp > 0 {
        if exp & 1 == 1 {
            res = (res * base) % modulo;
        }
        base = (base * base) % modulo;
        exp >>= 1;
    }
    res
}

pub fn sieve_primes(n: usize) -> Vec<usize> {
    if n < 2 {
        return vec![];
    }
    let mut is_prime = vec![true; n + 1];
    is_prime[0] = false;
    is_prime[1] = false;
    let mut i = 2;
    while i * i <= n {
        if is_prime[i] {
            let mut j = i * i;
            while j <= n {
                is_prime[j] = false;
                j += i;
            }
        }
        i += 1;
    }
    (2..=n).filter(|&x| is_prime[x]).collect()
}

// --- 6. KMP Search ---

pub fn kmp_search(text: &str, pattern: &str) -> Vec<usize> {
    let (t, p) = (text.as_bytes(), pattern.as_bytes());
    if p.is_empty() {
        return vec![0];
    }
    let mut pi = vec![0usize; p.len()];
    let mut j = 0;
    for i in 1..p.len() {
        while j > 0 && p[i] != p[j] {
            j = pi[j - 1];
        }
        if p[i] == p[j] {
            j += 1;
        }
        pi[i] = j;
    }
    let mut res = Vec::new();
    let mut j = 0;
    for i in 0..t.len() {
        while j > 0 && t[i] != p[j] {
            j = pi[j - 1];
        }
        if t[i] == p[j] {
            j += 1;
        }
        if j == p.len() {
            res.push(i + 1 - p.len());
            j = pi[j - 1];
        }
    }
    res
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_dsu() {
        let mut dsu = Dsu::new(5);
        assert!(dsu.union(0, 1));
        assert!(dsu.union(1, 2));
        assert!(!dsu.union(0, 2));
        assert_eq!(dsu.components, 3);
    }

    #[test]
    fn test_fenwick() {
        let mut bit = Fenwick::new(5);
        for (i, &v) in [2, 1, 3, 4, 5].iter().enumerate() {
            bit.add(i + 1, v);
        }
        assert_eq!(bit.range_sum(2, 4), 8);
    }

    #[test]
    fn test_segtree() {
        let mut st = SegTree::new(&[1, 3, 5, 7, 9], i32::MIN, |a, b| a.max(b));
        assert_eq!(st.query(1, 3), 7);
        st.update(2, 12);
        assert_eq!(st.query(1, 3), 12);
    }

    #[test]
    fn test_dijkstra_math_kmp() {
        let adj = vec![vec![(1, 4), (2, 1)], vec![(3, 1)], vec![(1, 2), (3, 5)], vec![]];
        assert_eq!(dijkstra(4, &adj, 0), vec![0, 3, 1, 4]);
        assert_eq!(mod_pow(2, 10, MOD), 1024);
        assert_eq!(sieve_primes(20), vec![2, 3, 5, 7, 11, 13, 17, 19]);
        assert_eq!(kmp_search("ababcababa", "aba"), vec![0, 5, 7]);
    }
}
