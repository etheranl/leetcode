// @desc see:https://leetcode.com/problems/count-paths-that-can-form-a-palindrome-in-a-tree/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_palindrome_paths(parent: Vec<i32>, s: String) -> i64 {
        let n = parent.len();
        let bytes = s.as_bytes();
        let mut g = vec![Vec::new(); n];
        for i in 1..n {
            let p = parent[i] as usize;
            g[p].push((i, 1u32 << (bytes[i] - b'a')));
        }
        let mut cnt: HashMap<u32, i64> = HashMap::with_capacity(n);
        cnt.insert(0, 1);
        let mut ans = 0i64;
        let mut stack = vec![(0usize, 0u32)];
        while let Some((u, xor)) = stack.pop() {
            for &(v, mask) in &g[u] {
                let x = xor ^ mask;
                ans += *cnt.get(&x).unwrap_or(&0);
                for k in 0..26 {
                    ans += *cnt.get(&(x ^ (1u32 << k))).unwrap_or(&0);
                }
                *cnt.entry(x).or_insert(0) += 1;
                stack.push((v, x));
            }
        }
        ans
    }
}
