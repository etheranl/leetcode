// @desc see:https://leetcode.com/problems/number-of-ways-to-reconstruct-a-tree/description/

impl Solution {
    // Credit: https://leetcode.com/problems/number-of-ways-to-reconstruct-a-tree/solutions/3200062/just-a-runnable-solution/
    pub fn check_ways(pairs: Vec<Vec<i32>>) -> i32 {
        let mut adj: std::collections::HashMap<i32, std::collections::HashSet<i32>> =
            std::collections::HashMap::new();
        for pair in pairs.iter() {
            adj.entry(pair[0]).or_default().insert(pair[1]);
            adj.entry(pair[1]).or_default().insert(pair[0]);
        }
        let mut q: std::collections::BinaryHeap<(usize, i32)> = std::collections::BinaryHeap::new();
        for (x, arr) in adj.iter() {
            q.push((arr.len(), *x));
        }
        let n = q.len();
        let mut multiple = false;
        let mut seen: std::collections::HashSet<i32> = std::collections::HashSet::new();
        while let Some((sz, v)) = q.pop() {
            let mut u = 0;
            let mut usz = n + 1;
            if !seen.is_empty() {
                for x in adj.get(&v).unwrap() {
                    if adj.get(x).unwrap().len() < usz && seen.contains(x) {
                        u = *x;
                        usz = adj.get(x).unwrap().len();
                    }
                }
            }
            seen.insert(v);
            if u == 0 {
                if sz != (n - 1) {
                    return 0;
                }
                continue;
            }
            for x in adj.get(&v).unwrap() {
                if *x == u {
                    continue;
                }
                if !adj.get(&u).unwrap().contains(x) {
                    return 0;
                }
            }
            if usz == sz {
                multiple = true;
            }
        }
        if multiple { 2 } else { 1 }
    }
}
