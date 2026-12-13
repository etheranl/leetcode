// @desc see:https://leetcode.com/problems/find-subarray-with-bitwise-or-closest-to-k/description/

impl Solution {
    pub fn minimum_difference(nums: Vec<i32>, k: i32) -> i32 {
        let max_val = *nums.iter().max().unwrap_or(&0) as u32;
        let m = (32 - max_val.leading_zeros()) as usize;
        let mut cnt = vec![0i32; m];
        let mut ans = i32::MAX;
        let (mut s, mut i) = (0i32, 0usize);

        for (j, &x) in nums.iter().enumerate() {
            s |= x;
            ans = ans.min((s - k).abs());
            for h in 0..m {
                if (x >> h) & 1 == 1 {
                    cnt[h] += 1;
                }
            }
            while i < j && s > k {
                let y = nums[i];
                for h in 0..m {
                    if (y >> h) & 1 == 1 {
                        cnt[h] -= 1;
                        if cnt[h] == 0 {
                            s ^= 1 << h;
                        }
                    }
                }
                ans = ans.min((s - k).abs());
                i += 1;
            }
        }
        ans
    }
}
