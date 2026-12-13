// @desc see:https://leetcode.com/problems/valid-k-unique-subarrays-ii/description/

impl Solution {
    pub fn valid_subarrays(nums: Vec<i32>, k: i32, l0: i32, r0: i32, q: i32) -> Vec<bool> {
        let n = nums.len();
        let max_val = *nums.iter().max().unwrap_or(&0) as usize;

        let mut cnt = vec![0i32; max_val + 1];
        let mut min_left = |target_k: i32| -> Vec<usize> {
            cnt.fill(0);
            let mut res = vec![n; n];
            let mut distinct = 0i32;
            let mut l = 0usize;
            for r in 0..n {
                let vr = nums[r] as usize;
                if cnt[vr] == 0 {
                    distinct += 1;
                }
                cnt[vr] += 1;
                while distinct == target_k + 1 {
                    let vl = nums[l] as usize;
                    cnt[vl] -= 1;
                    if cnt[vl] == 0 {
                        distinct -= 1;
                    }
                    l += 1;
                }
                if distinct == target_k {
                    res[r] = l;
                }
            }
            res
        };

        let left = min_left(k);
        let right = min_left(k - 1);

        let mut seed: u64 = 0x9e37_79b9_7f4a_7c15;
        let mut next_u32 = || -> u32 {
            seed ^= seed << 13;
            seed ^= seed >> 7;
            seed ^= seed << 17;
            ((seed as u32) % u32::MAX) + 1
        };

        let mut h1 = vec![0u32; max_val + 1];
        let mut h2 = vec![0u32; max_val + 1];
        let mut pref1 = vec![0u32; n + 1];
        let mut pref2 = vec![0u32; n + 1];
        for i in 0..n {
            let v = nums[i] as usize;
            if h1[v] == 0 {
                h1[v] = next_u32();
                h2[v] = next_u32();
            }
            pref1[i + 1] = pref1[i] ^ h1[v];
            pref2[i + 1] = pref2[i] ^ h2[v];
        }

        let q = q as usize;
        let mut ans = Vec::with_capacity(q);
        let mut l = l0 as usize;
        let mut r = r0 as usize;
        for _ in 0..q {
            let ok = ((r - l + 1) & 1) == 0
                && pref1[r + 1] == pref1[l]
                && pref2[r + 1] == pref2[l]
                && left[r] <= l
                && l < right[r];
            ans.push(ok);
            let g = if ok { l + r } else { r - l };
            let nl = (l ^ g) % n;
            let nr = (r ^ g) % n;
            if nl > nr {
                l = nr;
                r = nl;
            } else {
                l = nl;
                r = nr;
            }
        }
        ans
    }
}
