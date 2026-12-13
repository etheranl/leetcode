// @desc see:https://leetcode.com/problems/generate-random-point-in-a-circle/description/

struct Solution {
    radius: f64,
    x_center: f64,
    y_center: f64,
    seed: u64,
}

impl Solution {
    fn new(radius: f64, x_center: f64, y_center: f64) -> Self {
        Self {
            radius,
            x_center,
            y_center,
            seed: 0x9e3779b97f4a7c15,
        }
    }

    fn next_f64(&mut self) -> f64 {
        let mut x = self.seed;
        x ^= x << 13;
        x ^= x >> 7;
        x ^= x << 17;
        self.seed = x;
        ((x >> 11) as f64) * (1.0 / ((1u64 << 53) as f64))
    }

    fn rand_point(&mut self) -> Vec<f64> {
        let r = self.next_f64().sqrt() * self.radius;
        let theta = self.next_f64() * 2.0 * std::f64::consts::PI;
        vec![self.x_center + r * theta.cos(), self.y_center + r * theta.sin()]
    }
}
