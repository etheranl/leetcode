// @desc see:https://leetcode.com/problems/minimum-cost-to-divide-array-into-subarrays/description/

impl Solution {
    pub fn minimum_cost(nums: Vec<i32>, cost: Vec<i32>, k: i32) -> i64 {
        let n = nums.len();
        let k = k as i64;
        let mut p1 = vec![0i64; n + 1];
        let mut p2 = vec![0i64; n + 1];
        for i in 0..n {
            p1[i + 1] = p1[i] + nums[i] as i64;
            p2[i + 1] = p2[i] + cost[i] as i64;
        }

        let is_bad = |a1: i64, b1: i64, a2: i64, b2: i64, a3: i64, b3: i64| -> bool {
            (b2 - b3) as i128 * (a2 - a1) as i128 >= (b1 - b2) as i128 * (a3 - a2) as i128
        };

        let mut hull: Vec<(i64, i64)> = Vec::with_capacity(n);
        let mut head = 0usize;
        let mut dp = 0i64;

        for i in (0..n).rev() {
            let a = -p1[i + 1];
            let b = dp + p1[i + 1] * p2[i + 1];
            while hull.len() - head >= 2 {
                let (a1, b1) = hull[hull.len() - 2];
                let (a2, b2) = hull[hull.len() - 1];
                if is_bad(a1, b1, a2, b2, a, b) {
                    hull.pop();
                } else {
                    break;
                }
            }
            hull.push((a, b));

            let x = p2[i];
            while head + 1 < hull.len()
                && hull[head + 1].0 * x + hull[head + 1].1 <= hull[head].0 * x + hull[head].1
            {
                head += 1;
            }
            dp = hull[head].0 * x + hull[head].1 + k * (p2[n] - p2[i]);
        }

        dp
    }
}
