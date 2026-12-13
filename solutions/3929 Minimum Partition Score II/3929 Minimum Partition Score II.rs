// @desc see:https://leetcode.com/problems/minimum-partition-score-ii/description/

impl Solution {
    pub fn min_partition_score(nums: Vec<i32>, k: i32) -> i64 {
        let n = nums.len();
        let mut prefix = vec![0_i128; n + 1];
        for i in 0..n {
            prefix[i + 1] = prefix[i] + nums[i] as i128;
        }

        let mut mx = 0_i128;
        let total_sum = prefix[n];
        for i in 1..n {
            let diff = prefix[i] * (total_sum - prefix[i]);
            if diff > mx {
                mx = diff;
            }
        }

        let mut hm = vec![0_i128; n + 1];
        let mut hb = vec![0_i128; n + 1];
        let mut hc = vec![0_i32; n + 1];

        let mut evaluate = |lambda: i128| -> (i128, i32) {
            let mut head = 0usize;
            let mut tail = 1usize;
            hm[0] = 0;
            hb[0] = 0;
            hc[0] = 0;
            let mut dp = 0_i128;
            let mut cnt = 0_i32;

            for i in 0..n {
                let x = prefix[i + 1];
                while tail - head >= 2
                    && hm[head] * x + hb[head] > hm[head + 1] * x + hb[head + 1]
                {
                    head += 1;
                }
                dp = (hm[head] * x + hb[head]) + (x * x + x) / 2 + lambda;
                cnt = hc[head] + 1;
                let m3 = -x;
                let b3 = dp + (x * x - x) / 2;
                while tail - head >= 2 {
                    let i1 = tail - 2;
                    let i2 = tail - 1;
                    let lhs = (hb[i2] - hb[i1]) * (hm[i2] - m3);
                    let rhs = (b3 - hb[i2]) * (hm[i1] - hm[i2]);
                    if lhs >= rhs {
                        tail -= 1;
                    } else {
                        break;
                    }
                }
                hm[tail] = m3;
                hb[tail] = b3;
                hc[tail] = cnt;
                tail += 1;
            }
            (dp, cnt)
        };

        let mut left = 0_i128;
        let mut right = mx;
        while left <= right {
            let mid = left + (right - left) / 2;
            if evaluate(mid).1 <= k {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }
        (evaluate(left).0 - (k as i128) * left) as i64
    }
}
