// @desc see:https://leetcode.com/problems/design-a-3d-binary-matrix-with-efficient-layer-tracking/description/

use std::collections::BTreeSet;

struct Matrix3D {
    n: usize,
    grid: Vec<bool>,
    layer_counts: Vec<i32>,
    layers: BTreeSet<(i32, usize)>,
}

impl Matrix3D {
    fn new(n: i32) -> Self {
        let n = n as usize;
        let mut layers = BTreeSet::new();
        for x in 0..n {
            layers.insert((0, x));
        }
        Self {
            n,
            grid: vec![false; n * n * n],
            layer_counts: vec![0; n],
            layers,
        }
    }

    fn set_cell(&mut self, x: i32, y: i32, z: i32) {
        let (x, y, z) = (x as usize, y as usize, z as usize);
        let idx = (x * self.n + y) * self.n + z;
        if !self.grid[idx] {
            self.grid[idx] = true;
            self.layers.remove(&(self.layer_counts[x], x));
            self.layer_counts[x] += 1;
            self.layers.insert((self.layer_counts[x], x));
        }
    }

    fn unset_cell(&mut self, x: i32, y: i32, z: i32) {
        let (x, y, z) = (x as usize, y as usize, z as usize);
        let idx = (x * self.n + y) * self.n + z;
        if self.grid[idx] {
            self.grid[idx] = false;
            self.layers.remove(&(self.layer_counts[x], x));
            self.layer_counts[x] -= 1;
            self.layers.insert((self.layer_counts[x], x));
        }
    }

    fn largest_matrix(&self) -> i32 {
        self.layers.last().unwrap().1 as i32
    }
}
