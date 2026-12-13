// @desc see:https://leetcode.com/problems/minimum-cost-to-convert-string-iii/description/

impl Solution {
    pub fn min_cost(source: String, target: String, rules: Vec<Vec<String>>, costs: Vec<i32>) -> i32 {
        const INF: i64 = i64::MAX / 4;
        let src = source.as_bytes();
        let tgt = target.as_bytes();
        let n = src.len();

        let mut by_first: Vec<Vec<(&[u8], &[u8], i64)>> = vec![Vec::new(); 26];
        for (rule, &cost) in rules.iter().zip(costs.iter()) {
            let p = rule[0].as_bytes();
            let r = rule[1].as_bytes();
            let c = cost as i64 + p.iter().filter(|&&b| b == b'*').count() as i64;
            by_first[(r[0] - b'a') as usize].push((p, r, c));
        }

        let mut dp = vec![INF; n + 1];
        dp[0] = 0;
        for i in 0..n {
            let cur = dp[i];
            if cur >= INF {
                continue;
            }
            if src[i] == tgt[i] && cur < dp[i + 1] {
                dp[i + 1] = cur;
            }
            for &(p, r, c) in &by_first[(tgt[i] - b'a') as usize] {
                let len = p.len();
                if i + len > n {
                    continue;
                }
                let next_cost = cur + c;
                if next_cost >= dp[i + len] {
                    continue;
                }
                if r == &tgt[i..i + len]
                    && p.iter()
                        .zip(&src[i..i + len])
                        .all(|(&pc, &sc)| pc == b'*' || pc == sc)
                {
                    dp[i + len] = next_cost;
                }
            }
        }

        if dp[n] >= INF {
            -1
        } else {
            dp[n] as i32
        }
    }
}
