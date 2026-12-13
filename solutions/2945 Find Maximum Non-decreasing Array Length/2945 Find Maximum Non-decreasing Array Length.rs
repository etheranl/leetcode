// @desc see:https://leetcode.com/problems/find-maximum-non-decreasing-array-length/description/

impl Solution {
    pub fn find_maximum_length(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut f = vec![0i32; n + 1];
        let mut pre = vec![0usize; n + 2];
        let mut s = vec![0i64; n + 1];
        for (i, &x) in nums.iter().enumerate() {
            s[i + 1] = s[i] + x as i64;
        }
        for i in 1..=n {
            pre[i] = pre[i].max(pre[i - 1]);
            f[i] = f[pre[i]] + 1;
            let j = s.partition_point(|&v| v < s[i] * 2 - s[pre[i]]);
            pre[j] = pre[j].max(i);
        }
        f[n]
    }
}
