// @desc see:https://leetcode.com/problems/permutations-iv/description/

impl Solution {
    pub fn permute(n: i32, k: i64) -> Vec<i32> {
        let n = n as usize;
        let mut k_rem = k as i128;
        let mut cnt = vec![0i128; n];
        cnt[0] = 1;
        for i in 0..n - 1 {
            let v = cnt[i] * (((i + 2) >> 1) as i128);
            cnt[i + 1] = v.min(k_rem);
        }

        let mut used = vec![false; n];
        let mut result = Vec::with_capacity(n);
        for i in 0..n {
            let ways = cnt[n - 1 - i];
            let need_parity = if i == 0 { 1 } else { (result[i - 1] & 1) ^ 1 };
            let mut picked = None;
            for j in 0..n {
                if used[j] {
                    continue;
                }
                if !((i == 0 && n % 2 == 0) || ((((j + 1) as i32) & 1) == need_parity)) {
                    continue;
                }
                if k_rem <= ways {
                    picked = Some(j);
                    break;
                }
                k_rem -= ways;
            }
            match picked {
                Some(p) => {
                    used[p] = true;
                    result.push((p + 1) as i32);
                }
                None => return Vec::new(),
            }
        }
        result
    }
}
