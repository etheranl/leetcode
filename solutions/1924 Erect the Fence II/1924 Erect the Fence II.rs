// @desc see:https://leetcode.com/problems/erect-the-fence-ii/description/

impl Solution {
    pub fn outer_trees(trees: Vec<Vec<i32>>) -> Vec<f64> {
        #[inline]
        fn dist(a: [f64; 2], b: [f64; 2]) -> f64 {
            (a[0] - b[0]).hypot(a[1] - b[1])
        }

        #[inline]
        fn in_circle(p: [f64; 2], c: [f64; 3]) -> bool {
            dist(p, [c[0], c[1]]) <= c[2] + 1e-9
        }

        #[inline]
        fn circle_two(a: [f64; 2], b: [f64; 2]) -> [f64; 3] {
            [(a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5, dist(a, b) * 0.5]
        }

        fn circle_three(a: [f64; 2], b: [f64; 2], c: [f64; 2]) -> [f64; 3] {
            let (x1, y1) = (a[0], a[1]);
            let (x2, y2) = (b[0], b[1]);
            let (x3, y3) = (c[0], c[1]);
            let d = 2.0 * (x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2));
            if d.abs() < 1e-12 {
                let c1 = circle_two(a, b);
                let c2 = circle_two(b, c);
                let c3 = circle_two(a, c);
                return [c1, c2, c3]
                    .into_iter()
                    .max_by(|u, v| u[2].total_cmp(&v[2]))
                    .unwrap();
            }
            let a2 = x1 * x1 + y1 * y1;
            let b2 = x2 * x2 + y2 * y2;
            let c2 = x3 * x3 + y3 * y3;
            let ux = (a2 * (y2 - y3) + b2 * (y3 - y1) + c2 * (y1 - y2)) / d;
            let uy = (a2 * (x3 - x2) + b2 * (x1 - x3) + c2 * (x2 - x1)) / d;
            [ux, uy, dist([ux, uy], a)]
        }

        let mut pts: Vec<[f64; 2]> = trees
            .into_iter()
            .map(|t| [t[0] as f64, t[1] as f64])
            .collect();
        let mut rng: u64 = 0x9e37_79b9_7f4a_7c15;
        for i in (1..pts.len()).rev() {
            rng ^= rng << 13;
            rng ^= rng >> 7;
            rng ^= rng << 17;
            let j = (rng as usize) % (i + 1);
            pts.swap(i, j);
        }

        let mut c = [pts[0][0], pts[0][1], 0.0];
        for i in 1..pts.len() {
            if !in_circle(pts[i], c) {
                c = [pts[i][0], pts[i][1], 0.0];
                for j in 0..i {
                    if !in_circle(pts[j], c) {
                        c = circle_two(pts[i], pts[j]);
                        for k in 0..j {
                            if !in_circle(pts[k], c) {
                                c = circle_three(pts[i], pts[j], pts[k]);
                            }
                        }
                    }
                }
            }
        }
        c.to_vec()
    }
}
