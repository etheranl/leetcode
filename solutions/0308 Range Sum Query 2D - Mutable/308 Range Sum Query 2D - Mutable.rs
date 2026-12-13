// @desc see:https://leetcode.com/problems/range-sum-query-2d-mutable/description/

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

    fn lowbit(x: usize) -> usize {
        x & x.wrapping_neg()
    }

    fn update(&mut self, mut x: usize, delta: i32) {
        while x <= self.n {
            self.c[x] += delta;
            x += Self::lowbit(x);
        }
    }

    fn query(&self, mut x: usize) -> i32 {
        let mut s = 0;
        while x > 0 {
            s += self.c[x];
            x -= Self::lowbit(x);
        }
        s
    }
}

pub struct NumMatrix {
    trees: Vec<BinaryIndexedTree>,
}

impl NumMatrix {
    pub fn new(matrix: Vec<Vec<i32>>) -> Self {
        let n = matrix.first().map_or(0, Vec::len);
        let mut trees = Vec::with_capacity(matrix.len());
        for row in matrix {
            let mut tree = BinaryIndexedTree::new(n);
            for (j, v) in row.into_iter().enumerate() {
                tree.update(j + 1, v);
            }
            trees.push(tree);
        }
        Self { trees }
    }

    pub fn update(&mut self, row: i32, col: i32, val: i32) {
        let tree = &mut self.trees[row as usize];
        let c = col as usize;
        let prev = tree.query(c + 1) - tree.query(c);
        tree.update(c + 1, val - prev);
    }

    pub fn sum_region(&self, row1: i32, col1: i32, row2: i32, col2: i32) -> i32 {
        let mut s = 0;
        let c1 = col1 as usize;
        let c2 = col2 as usize;
        for i in (row1 as usize)..=(row2 as usize) {
            let tree = &self.trees[i];
            s += tree.query(c2 + 1) - tree.query(c1);
        }
        s
    }
}
