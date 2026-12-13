// @desc see:https://leetcode.com/problems/generate-schedule/description/

impl Solution {
    pub fn generate_schedule(n: i32) -> Vec<Vec<i32>> {
        if n < 5 {
            return Vec::new();
        }
        let mut ans = Vec::with_capacity((n * (n - 1)) as usize);
        for d in 2..n - 1 {
            for i in 0..n {
                ans.push(vec![i, (i + d) % n]);
            }
        }
        for i in 0..n {
            ans.push(vec![i, (i + 1) % n]);
            ans.push(vec![(i + n - 1) % n, (i + n - 2) % n]);
        }
        ans
    }
}
