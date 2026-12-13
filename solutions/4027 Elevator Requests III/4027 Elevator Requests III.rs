// @desc see:https://leetcode.com/problems/elevator-requests-iii/description/

impl Solution {
    pub fn elevator_requests(n: i32, start: i32, requests: Vec<Vec<i32>>) -> i64 {
        let _ = n;
        let m = requests.len();
        const INF: i64 = 1_i64 << 60;
        let mut f = vec![vec![INF; m]; 1 << m];

        for mask in 1usize..(1 << m) {
            for j in 0..m {
                if (mask >> j) & 1 == 1 {
                    let i0 = mask ^ (1 << j);
                    if i0 == 0 {
                        let d = (start as i64 - requests[j][1] as i64).abs();
                        f[mask][j] = f[mask][j].min(d.max(requests[j][0] as i64));
                    } else {
                        for j0 in 0..m {
                            if j0 != j && (i0 >> j0) & 1 == 1 {
                                let d = (requests[j0][1] as i64 - requests[j][1] as i64).abs();
                                f[mask][j] = f[mask][j]
                                    .min((f[i0][j0] + d).max(requests[j][0] as i64));
                            }
                        }
                    }
                }
            }
        }

        let full = (1 << m) - 1;
        (0..m).map(|j| f[full][j]).min().unwrap_or(0)
    }
}
