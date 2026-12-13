// @desc see:https://leetcode.com/problems/valid-subarrays-with-matching-sum-digits-ii/description/

impl Solution {
    pub fn count_valid_subarrays(nums: Vec<i32>, x: i32) -> i64 {
        let n = nums.len();
        let x64 = x as i64;
        let mut prefix = vec![0i64; n + 1];
        for (i, &v) in nums.iter().enumerate() {
            prefix[i + 1] = prefix[i] + v as i64;
        }

        let total = prefix[n];
        let mut result = 0i64;
        let mut base = 1i64;
        while let Some(low_diff) = x64.checked_mul(base) {
            if low_diff > total {
                break;
            }
            let mut cnt = [0i64; 10];
            let high_diff = (x64 + 1).saturating_mul(base);
            let mut left = 0usize;
            let mut right = 0usize;
            for i in 0..n {
                let pi = prefix[i + 1];
                let upper = pi - low_diff;
                while right <= n && prefix[right] <= upper {
                    cnt[(prefix[right] % 10) as usize] += 1;
                    right += 1;
                }
                let lower = pi - high_diff;
                while left <= n && prefix[left] <= lower {
                    cnt[(prefix[left] % 10) as usize] -= 1;
                    left += 1;
                }
                result += cnt[((pi % 10 - x64 + 10) % 10) as usize];
            }
            match base.checked_mul(10) {
                Some(next_base) => base = next_base,
                None => break,
            }
        }
        result
    }
}
