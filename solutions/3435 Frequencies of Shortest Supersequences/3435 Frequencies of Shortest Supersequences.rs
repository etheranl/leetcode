// @desc see:https://leetcode.com/problems/frequencies-of-shortest-supersequences/description/

use std::collections::HashSet;

impl Solution {
    pub fn supersequences(words: Vec<String>) -> Vec<Vec<i32>> {
        let mut all = 0u32;
        let mut mask2 = 0u32;
        let mut g: [Vec<usize>; 26] = std::array::from_fn(|_| Vec::new());

        for s in &words {
            let b = s.as_bytes();
            let x = (b[0] - b'a') as usize;
            let y = (b[1] - b'a') as usize;
            all |= (1 << x) | (1 << y);
            if x == y {
                mask2 |= 1 << x;
            }
            g[x].push(y);
        }

        fn dfs(x: usize, sub: u32, g: &[Vec<usize>; 26], color: &mut [u8; 26]) -> bool {
            color[x] = 1;
            for &y in &g[x] {
                if (sub >> y) & 1 == 0 {
                    continue;
                }
                if color[y] == 1 || (color[y] == 0 && dfs(y, sub, g, color)) {
                    return true;
                }
            }
            color[x] = 2;
            false
        }

        let has_cycle = |sub: u32| -> bool {
            let mut color = [0u8; 26];
            for i in 0..26 {
                if color[i] == 0 && (sub >> i) & 1 != 0 && dfs(i, sub, &g, &mut color) {
                    return true;
                }
            }
            false
        };

        let mut set = HashSet::new();
        let mut max_size = 0u32;
        let mask1 = all ^ mask2;
        let mut sub = mask1;
        loop {
            let size = sub.count_ones();
            if size >= max_size && !has_cycle(sub) {
                if size > max_size {
                    max_size = size;
                    set.clear();
                }
                set.insert(sub);
            }
            if sub == 0 {
                break;
            }
            sub = (sub - 1) & mask1;
        }

        set.into_iter()
            .map(|sub| {
                (0..26)
                    .map(|i| (((all >> i) & 1) + (((all ^ sub) >> i) & 1)) as i32)
                    .collect()
            })
            .collect()
    }
}
