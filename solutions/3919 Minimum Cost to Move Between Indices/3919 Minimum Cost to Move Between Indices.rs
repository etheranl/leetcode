// @desc see:https://leetcode.com/problems/minimum-cost-to-move-between-indices/description/

impl Solution {
    pub fn min_cost(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = nums.len();
        let mut s1 = vec![0_i64; n];
        let mut s2 = vec![0_i64; n];
        for i in 1..n {
            let mut c1 = 1_i64;
            if i > 1 && nums[i - 1] as i64 - nums[i - 2] as i64 <= nums[i] as i64 - nums[i - 1] as i64 {
                c1 = nums[i] as i64 - nums[i - 1] as i64;
            }
            let mut c2 = 1_i64;
            if i + 1 < n && nums[i] as i64 - nums[i - 1] as i64 > nums[i + 1] as i64 - nums[i] as i64 {
                c2 = nums[i] as i64 - nums[i - 1] as i64;
            }
            s1[i] = s1[i - 1] + c1;
            s2[i] = s2[i - 1] + c2;
        }

        queries
            .into_iter()
            .map(|q| {
                let l = q[0] as usize;
                let r = q[1] as usize;
                if l < r {
                    (s1[r] - s1[l]) as i32
                } else {
                    (s2[l] - s2[r]) as i32
                }
            })
            .collect()
    }
}
