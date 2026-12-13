// @desc see:https://leetcode.com/problems/maximum-alternating-subarray-sum/description/

impl Solution {
    pub fn maximum_alternating_subarray_sum(nums: Vec<i32>) -> i64 {
        const INF: i64 = 1 << 60;
        let (mut ans, mut f, mut g) = (-INF, -INF, -INF);
        for x in nums {
            let x = x as i64;
            let nf = g.max(0) + x;
            let ng = f - x;
            f = nf;
            g = ng;
            ans = ans.max(f.max(g));
        }
        ans
    }
}
