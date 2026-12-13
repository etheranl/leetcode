// @desc see:https://leetcode.com/problems/longest-subarray-with-restricted-pair-sums/description/

impl Solution {
    pub fn max_subarray(nums: Vec<i32>) -> i32 {
        let mx = *nums.iter().max().unwrap_or(&0) as usize;
        let mut cnt_s = vec![0i32; (mx << 1) | 1];
        let mut cnt_d = vec![0i32; mx + 1];

        let mut ans = 0usize;
        let mut l = 0usize;

        for (r, &x) in nums.iter().enumerate() {
            let xu = x as usize;
            while cnt_s[xu] > 0 || cnt_d[xu] > 0 {
                let y = nums[l] as usize;
                l += 1;
                for i in l..r {
                    let z = nums[i] as usize;
                    cnt_s[y + z] -= 1;
                    cnt_d[y.abs_diff(z)] -= 1;
                }
            }

            for i in l..r {
                let y = nums[i] as usize;
                cnt_s[xu + y] += 1;
                cnt_d[xu.abs_diff(y)] += 1;
            }

            ans = ans.max(r - l + 1);
        }

        ans as i32
    }
}
