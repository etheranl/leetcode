// @desc see:https://leetcode.com/problems/best-reachable-tower/description/

impl Solution {
    pub fn best_tower(towers: Vec<Vec<i32>>, center: Vec<i32>, radius: i32) -> Vec<i32> {
        let (cx, cy) = (center[0] as i64, center[1] as i64);
        let radius = radius as i64;
        let mut best: Option<(i32, i32, i32)> = None;

        for a in towers {
            let (x, y, q) = (a[0], a[1], a[2]);
            let dist = (x as i64 - cx).abs() + (y as i64 - cy).abs();
            if dist > radius {
                continue;
            }
            let cand = (-q, x, y);
            if best.is_none_or(|b| cand < b) {
                best = Some(cand);
            }
        }

        match best {
            Some((_, x, y)) => vec![x, y],
            None => vec![-1, -1],
        }
    }
}
