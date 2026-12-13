// @desc see:https://leetcode.com/problems/smallest-balanced-split-queries/description/

impl Solution {
    pub fn balanced_splits(s: String, queries: Vec<String>) -> Vec<i32> {
        let mut first = [-1i32; 26];
        let mut last = [-1i32; 26];
        for (i, &b) in s.as_bytes().iter().enumerate() {
            let c = (b - b'a') as usize;
            if first[c] == -1 {
                first[c] = i as i32;
            }
            last[c] = i as i32;
        }

        let mut cache = [-2i32; 26 * 26];
        let mut ans = Vec::with_capacity(queries.len());
        let mut events = Vec::with_capacity(52);

        for q in queries {
            let qb = q.as_bytes();
            let c = (qb[0] - b'a') as usize;
            let d = (qb[1] - b'a') as usize;
            let key = c * 26 + d;
            if cache[key] == -2 {
                events.clear();
                for ch in c..=d {
                    if first[ch] != -1 {
                        events.push(first[ch]);
                        events.push(last[ch]);
                    }
                }
                cache[key] = if events.is_empty() {
                    0
                } else {
                    events.sort_unstable();
                    let k = events.len() / 2;
                    if events[k - 1] < events[k] {
                        events[k - 1]
                    } else {
                        -1
                    }
                };
            }
            ans.push(cache[key]);
        }
        ans
    }
}
