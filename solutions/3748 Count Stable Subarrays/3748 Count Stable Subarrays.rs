// @desc see:https://leetcode.com/problems/count-stable-subarrays/description/

impl Solution {
    pub fn count_stable_subarrays(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i64> {
        let n = nums.len();
        let mut seg = Vec::new();
        let mut s = vec![0i64];

        let mut l = 0usize;
        for r in 0..n {
            if r == n - 1 || nums[r] > nums[r + 1] {
                seg.push(l);
                let k = (r - l + 1) as i64;
                s.push(s.last().unwrap() + k * (k + 1) / 2);
                l = r + 1;
            }
        }

        queries
            .into_iter()
            .map(|q| {
                let left = q[0] as usize;
                let right = q[1] as usize;
                let i = seg.partition_point(|&x| x < left + 1);
                let j = seg.partition_point(|&x| x < right + 1) - 1;
                if i > j {
                    let k = (right - left + 1) as i64;
                    k * (k + 1) / 2
                } else {
                    let a = (seg[i] - left) as i64;
                    let b = (right - seg[j] + 1) as i64;
                    a * (a + 1) / 2 + s[j] - s[i] + b * (b + 1) / 2
                }
            })
            .collect()
    }
}
