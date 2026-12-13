// @desc see:https://leetcode.com/problems/elevator-requests-ii/description/

impl Solution {
    pub fn elevator_requests(n: i32, start: i32, requests: Vec<i32>) -> i64 {
        let _ = n;
        let mut arr = requests;
        if !arr.contains(&start) {
            arr.push(start);
        }
        arr.sort_unstable();
        let m = arr.len();
        let k = arr.iter().position(|&x| x == start).unwrap();

        const INF: i64 = i64::MAX / 4;
        let mut dp0 = vec![INF; m];
        let mut dp1 = vec![INF; m];
        let mut ndp0 = vec![INF; m];
        let mut ndp1 = vec![INF; m];
        dp0[k] = 0;
        dp1[k] = 0;

        for l in 1..m {
            ndp0.fill(INF);
            ndp1.fill(INF);
            let rem = (m - l) as i64;
            let lo = (k + 1).saturating_sub(l);
            let hi = (m - l).min(k);
            for i in lo..=hi {
                let j = i + l - 1;
                let c0 = dp0[i];
                let c1 = dp1[i];
                if i > 0 {
                    let v0 = c0 + (arr[i] - arr[i - 1]) as i64 * rem;
                    let v1 = c1 + (arr[j] - arr[i - 1]) as i64 * rem;
                    let best = v0.min(v1);
                    if best < ndp0[i - 1] {
                        ndp0[i - 1] = best;
                    }
                }
                if j + 1 < m {
                    let v0 = c0 + (arr[j + 1] - arr[i]) as i64 * rem;
                    let v1 = c1 + (arr[j + 1] - arr[j]) as i64 * rem;
                    let best = v0.min(v1);
                    if best < ndp1[i] {
                        ndp1[i] = best;
                    }
                }
            }
            std::mem::swap(&mut dp0, &mut ndp0);
            std::mem::swap(&mut dp1, &mut ndp1);
        }

        dp0[0].min(dp1[0])
    }
}
