// @desc see:https://leetcode.com/problems/beautiful-pairs/description/

use std::collections::HashMap;

impl Solution {
    pub fn beautiful_pair(nums1: Vec<i32>, nums2: Vec<i32>) -> Vec<i32> {
        let n = nums1.len();
        let mut seen: HashMap<(i32, i32), Vec<usize>> = HashMap::with_capacity(n);
        for i in 0..n {
            seen.entry((nums1[i], nums2[i])).or_default().push(i);
        }
        let mut points = Vec::with_capacity(n);
        for i in 0..n {
            let key = (nums1[i], nums2[i]);
            if let Some(indices) = seen.get(&key)
                && indices.len() > 1
            {
                return vec![indices[0] as i32, indices[1] as i32];
            }
            points.push((nums1[i] as i64, nums2[i] as i64, i));
        }
        points.sort_unstable_by_key(|p| p.0);

        fn dfs(points: &[(i64, i64, usize)], l: usize, r: usize) -> (i64, usize, usize) {
            if l >= r {
                return (i64::MAX / 4, usize::MAX, usize::MAX);
            }
            let m = l + ((r - l) >> 1);
            let x = points[m].0;
            let mut best = dfs(points, l, m).min(dfs(points, m + 1, r));
            let mut strip: Vec<(i64, i64, usize)> = points[l..=r]
                .iter()
                .copied()
                .filter(|p| (p.0 - x).abs() <= best.0)
                .collect();
            strip.sort_unstable_by_key(|p| p.1);
            for i in 0..strip.len() {
                for j in (i + 1)..strip.len() {
                    if strip[j].1 - strip[i].1 > best.0 {
                        break;
                    }
                    let pi = strip[i].2.min(strip[j].2);
                    let pj = strip[i].2.max(strip[j].2);
                    let d = (strip[i].0 - strip[j].0).abs() + (strip[i].1 - strip[j].1).abs();
                    best = best.min((d, pi, pj));
                }
            }
            best
        }

        let ans = dfs(&points, 0, n - 1);
        vec![ans.1 as i32, ans.2 as i32]
    }
}
