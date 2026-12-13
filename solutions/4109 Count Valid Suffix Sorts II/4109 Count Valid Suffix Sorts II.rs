// @desc see:https://leetcode.com/problems/count-valid-suffix-sorts-ii/description/

impl Solution {
    pub fn count_suffix(nums: Vec<i32>, target: Vec<i32>) -> Vec<i32> {
        let (n, m) = (nums.len(), target.len());
        if m < n {
            return Vec::new();
        }
        let max_val = nums
            .iter()
            .chain(target.iter())
            .copied()
            .max()
            .unwrap_or(0) as usize;

        let s_len = n + 1 + m;
        let mut s = Vec::with_capacity(s_len);
        s.extend_from_slice(&nums);
        s.push(0);
        s.extend_from_slice(&target);

        let mut z = vec![0usize; s_len];
        let (mut l, mut r) = (0usize, 0usize);
        for i in 1..s_len {
            if i <= r {
                z[i] = (r - i + 1).min(z[i - l]);
            }
            while i + z[i] < s_len && s[z[i]] == s[i + z[i]] {
                z[i] += 1;
            }
            if i + z[i] > r + 1 {
                l = i;
                r = i + z[i] - 1;
            }
        }

        let mut prefix = vec![0usize; m];
        for i in 0..m.saturating_sub(1) {
            prefix[i + 1] = if target[i] >= target[i + 1] {
                prefix[i]
            } else {
                i + 1
            };
        }

        let mut cnt = vec![0i32; max_val + 1];
        let mut non_zero = 0usize;
        for &x in &nums {
            let ux = x as usize;
            if cnt[ux] == 0 {
                non_zero += 1;
            }
            cnt[ux] += 1;
        }

        let mut result = vec![0i32; m - n + 1];
        for i in 0..m {
            let x = target[i] as usize;
            if cnt[x] == 0 {
                non_zero += 1;
            }
            cnt[x] -= 1;
            if cnt[x] == 0 {
                non_zero -= 1;
            }

            if i + 1 < n {
                continue;
            }
            let k = i + 1 - n;

            if non_zero == 0 {
                let hi = z[n + 1 + k].min(n - 1);
                let lo = prefix[i].saturating_sub(k);
                result[k] = if hi >= lo { (hi - lo + 1) as i32 } else { 0 };
            }

            let out = target[k] as usize;
            if cnt[out] == 0 {
                non_zero += 1;
            }
            cnt[out] += 1;
            if cnt[out] == 0 {
                non_zero -= 1;
            }
        }

        result
    }
}
