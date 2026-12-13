// @desc see:https://leetcode.com/problems/minimum-operations-to-form-subsequence-with-target-sum/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>, target: i32) -> i32 {
        let mut s = 0i64;
        let mut cnt = [0i64; 32];
        for x in nums {
            s += x as i64;
            for i in 0..31 {
                if (x >> i) & 1 == 1 {
                    cnt[i] += 1;
                }
            }
        }
        if s < target as i64 {
            return -1;
        }
        let mut ans = 0i32;
        let mut i = 0usize;
        let mut j = 0usize;
        loop {
            while i < 32 && ((target >> i) & 1) == 0 {
                i += 1;
            }
            if i == 32 {
                return ans;
            }
            while j < i {
                cnt[j + 1] += cnt[j] >> 1;
                cnt[j] %= 2;
                j += 1;
            }
            while cnt[j] == 0 {
                cnt[j] = 1;
                j += 1;
            }
            ans += (j - i) as i32;
            cnt[j] -= 1;
            j = i;
            i += 1;
        }
    }
}
