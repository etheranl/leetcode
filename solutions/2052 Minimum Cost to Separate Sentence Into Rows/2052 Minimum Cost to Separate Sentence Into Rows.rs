// @desc see:https://leetcode.com/problems/minimum-cost-to-separate-sentence-into-rows/description/

impl Solution {
    pub fn minimum_cost(sentence: String, k: i32) -> i32 {
        let k = k as usize;
        let mut s = vec![0usize];
        for w in sentence.split(' ') {
            s.push(s.last().unwrap() + w.len());
        }
        let n = s.len() - 1;
        let mut f = vec![-1i32; n];

        fn dfs(i: usize, n: usize, k: usize, s: &[usize], f: &mut [i32]) -> i32 {
            if s[n] - s[i] + (n - i - 1) <= k {
                return 0;
            }
            if f[i] != -1 {
                return f[i];
            }
            let mut ans = i32::MAX;
            for j in (i + 1)..n {
                let m = s[j] - s[i] + (j - i - 1);
                if m > k {
                    break;
                }
                let diff = (k - m) as i32;
                ans = ans.min(dfs(j, n, k, s, f) + diff * diff);
            }
            f[i] = ans;
            ans
        }

        dfs(0, n, k, &s, &mut f)
    }
}
