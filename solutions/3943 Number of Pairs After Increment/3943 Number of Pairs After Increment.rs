// @desc see:https://leetcode.com/problems/number-of-pairs-after-increment/description/

use std::collections::HashMap;

impl Solution {
    pub fn number_of_pairs(nums1: Vec<i32>, nums2: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let mut cnt1_map: HashMap<i64, i64> = HashMap::new();
        for x in nums1 {
            *cnt1_map.entry(x as i64).or_insert(0) += 1;
        }
        let vals1: Vec<i64> = cnt1_map.keys().copied().collect();
        let freq1: Vec<i64> = vals1.iter().map(|v| cnt1_map[v]).collect();
        let k1 = vals1.len();

        let m = nums2.len();
        let mut arr: Vec<i64> = nums2.into_iter().map(|x| x as i64).collect();
        let b = ((k1 * m) as f64).sqrt() as usize + 1;
        let nb = m.div_ceil(b);

        let mut cnt2: Vec<HashMap<i64, i64>> = (0..nb)
            .map(|i| {
                let mut map = HashMap::new();
                let start = i * b;
                let end = (start + b).min(m);
                for &v in &arr[start..end] {
                    *map.entry(v).or_insert(0) += 1;
                }
                map
            })
            .collect();
        let mut lazy = vec![0i64; nb];

        fn update_range(
            map: &mut HashMap<i64, i64>,
            arr: &mut [i64],
            left: usize,
            right: usize,
            val: i64,
        ) {
            for item in &mut arr[left..=right] {
                let old_v = *item;
                if let Some(c) = map.get_mut(&old_v) {
                    *c -= 1;
                    if *c == 0 {
                        map.remove(&old_v);
                    }
                }
                let new_v = old_v + val;
                *item = new_v;
                *map.entry(new_v).or_insert(0) += 1;
            }
        }

        let mut result = Vec::new();
        for q in queries {
            if q[0] == 2 {
                let tot = q[1] as i64;
                let mut total = 0i64;
                for j in 0..k1 {
                    let target = tot - vals1[j];
                    let c1 = freq1[j];
                    for i in 0..nb {
                        if let Some(&c2) = cnt2[i].get(&(target - lazy[i])) {
                            total += c2 * c1;
                        }
                    }
                }
                result.push(total as i32);
            } else {
                let x = q[1] as usize;
                let y = q[2] as usize;
                let val = q[3] as i64;
                let bx = x / b;
                let by = y / b;
                if bx == by {
                    update_range(&mut cnt2[bx], &mut arr, x, y, val);
                } else {
                    update_range(&mut cnt2[bx], &mut arr, x, (bx + 1) * b - 1, val);
                    for l in &mut lazy[(bx + 1)..by] {
                        *l += val;
                    }
                    update_range(&mut cnt2[by], &mut arr, by * b, y, val);
                }
            }
        }
        result
    }
}
