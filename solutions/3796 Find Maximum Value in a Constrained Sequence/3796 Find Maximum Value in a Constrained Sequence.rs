// @desc see:https://leetcode.com/problems/find-maximum-value-in-a-constrained-sequence/description/

impl Solution {
    pub fn find_max_val(n: i32, restrictions: Vec<Vec<i32>>, diff: Vec<i32>) -> i32 {
        let n = n as usize;
        let mut max_val = vec![i64::MAX; n];
        for r in restrictions {
            let idx = r[0] as usize;
            max_val[idx] = max_val[idx].min(r[1] as i64);
        }

        let mut a = vec![0i64; n];
        for (i, &d) in diff.iter().enumerate() {
            a[i + 1] = (a[i] + d as i64).min(max_val[i + 1]);
        }
        for i in (1..n - 1).rev() {
            a[i] = a[i].min(a[i + 1] + diff[i] as i64);
        }
        a.into_iter().max().unwrap() as i32
    }
}
