// @desc see:https://leetcode.com/problems/minimum-operations-to-transform-array/description/

impl Solution {
    pub fn min_operations(nums1: Vec<i32>, nums2: Vec<i32>) -> i64 {
        let mut ans = 1i64;
        let n = nums1.len();
        let last = nums2[n] as i64;
        let mut ok = false;
        let mut d = i64::MAX;

        for i in 0..n {
            let x = nums1[i].max(nums2[i]) as i64;
            let y = nums1[i].min(nums2[i]) as i64;
            ans += x - y;
            d = d.min((x - last).abs().min((y - last).abs()));
            if last >= y && last <= x {
                ok = true;
            }
        }
        if !ok {
            ans += d;
        }
        ans
    }
}
