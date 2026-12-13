// @desc see:https://leetcode.com/problems/smallest-subarray-to-sort-in-every-sliding-window/description/

impl Solution {
    pub fn min_subarray_sort(nums: Vec<i32>, k: i32) -> Vec<i32> {
        let k = k as usize;
        let n = nums.len();
        let f = |i: usize, j: usize| -> i32 {
            let mut mi = i32::MAX;
            let mut mx = i32::MIN;
            let mut l = -1i32;
            let mut r = -1i32;
            for p in i..=j {
                if nums[p] < mx {
                    r = p as i32;
                } else {
                    mx = nums[p];
                }
                let q = j - p + i;
                if nums[q] > mi {
                    l = q as i32;
                } else {
                    mi = nums[q];
                }
            }
            if r == -1 { 0 } else { r - l + 1 }
        };

        let mut ans = Vec::with_capacity(n - k + 1);
        for i in 0..=n - k {
            ans.push(f(i, i + k - 1));
        }
        ans
    }
}
