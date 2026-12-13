// @desc see:https://leetcode.com/problems/determine-if-a-simple-graph-exists/description/

impl Solution {
    pub fn simple_graph_exists(degrees: Vec<i32>) -> bool {
        let total: i64 = degrees.iter().map(|&x| x as i64).sum();
        if total % 2 != 0 {
            return false;
        }
        let mut d: Vec<i64> = degrees.into_iter().map(|x| x as i64).collect();
        d.sort_unstable_by(|a, b| b.cmp(a));
        let n = d.len();
        let mut lhs = 0i64;
        let mut suffix1 = total;
        let mut suffix2 = 0i64;
        let mut i = n as isize - 1;

        for k in 1..=n {
            let k64 = k as i64;
            lhs += d[k - 1];
            suffix1 -= d[k - 1];
            while i >= 0 && d[i as usize] < k64 {
                suffix2 += d[i as usize];
                i -= 1;
            }
            let rem = i - (k as isize) + 1;
            let rhs = k64 * (k64 - 1)
                + if rem > 0 {
                    rem as i64 * k64 + suffix2
                } else {
                    suffix1
                };
            if lhs > rhs {
                return false;
            }
        }
        true
    }
}
