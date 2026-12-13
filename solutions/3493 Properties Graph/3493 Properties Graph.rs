// @desc see:https://leetcode.com/problems/properties-graph/description/

use std::collections::HashSet;

impl Solution {
    pub fn number_of_components(properties: Vec<Vec<i32>>, k: i32) -> i32 {
        let n = properties.len();
        let k = k as usize;
        let sets: Vec<HashSet<i32>> = properties
            .into_iter()
            .map(|row| row.into_iter().collect())
            .collect();

        let mut parent: Vec<usize> = (0..n).collect();
        fn find(parent: &mut [usize], mut x: usize) -> usize {
            while parent[x] != x {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            x
        }

        let mut comps = n as i32;
        for i in 0..n {
            for j in 0..i {
                let ri = find(&mut parent, i);
                let rj = find(&mut parent, j);
                if ri == rj {
                    continue;
                }
                let (small, large) = if sets[i].len() <= sets[j].len() {
                    (&sets[i], &sets[j])
                } else {
                    (&sets[j], &sets[i])
                };
                if small.iter().filter(|x| large.contains(x)).count() >= k {
                    parent[ri] = rj;
                    comps -= 1;
                }
            }
        }

        comps
    }
}
