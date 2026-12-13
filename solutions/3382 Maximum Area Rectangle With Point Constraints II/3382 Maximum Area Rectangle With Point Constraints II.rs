// @desc see:https://leetcode.com/problems/maximum-area-rectangle-with-point-constraints-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_rectangle_area(x_coord: Vec<i32>, y_coord: Vec<i32>) -> i64 {
        let n = x_coord.len();
        let mut order: Vec<usize> = (0..n).collect();
        order.sort_unstable_by(|&a, &b| {
            x_coord[a].cmp(&x_coord[b]).then_with(|| y_coord[a].cmp(&y_coord[b]))
        });

        let mut sorted_y = y_coord.clone();
        sorted_y.sort_unstable();
        sorted_y.dedup();
        let m = sorted_y.len();

        let mut bit = vec![0i32; m + 1];
        let bit_add = |bit: &mut [i32], mut i: usize, val: i32| {
            while i <= m {
                bit[i] += val;
                i += i & i.wrapping_neg();
            }
        };
        let bit_query = |bit: &[i32], mut i: usize| -> i32 {
            let mut s = 0;
            while i > 0 {
                s += bit[i];
                i -= i & i.wrapping_neg();
            }
            s
        };

        let mut last: HashMap<(usize, usize), (i32, i32)> = HashMap::new();
        let mut res = -1i64;
        let mut prev_x = 0;
        let mut prev_y = 0;
        let mut prev_y_idx = 0usize;

        for (k, &idx) in order.iter().enumerate() {
            let x = x_coord[idx];
            let y = y_coord[idx];
            let y_idx = sorted_y.binary_search(&y).unwrap() + 1;
            bit_add(&mut bit, y_idx, 1);

            if k > 0 && x == prev_x {
                let curr = bit_query(&bit, y_idx) - bit_query(&bit, prev_y_idx - 1);
                if let Some(&(pc, lx)) = last.get(&(prev_y_idx, y_idx)) {
                    if pc == curr - 2 {
                        let area = (x - lx) as i64 * (y - prev_y) as i64;
                        res = res.max(area);
                    }
                }
                last.insert((prev_y_idx, y_idx), (curr, x));
            }
            prev_x = x;
            prev_y = y;
            prev_y_idx = y_idx;
        }
        res
    }
}
