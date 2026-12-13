// @desc see:https://leetcode.com/problems/choose-numbers-from-two-arrays-in-range/description/

impl Solution {
    pub fn count_subranges(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let s1: usize = nums1.iter().map(|&x| x as usize).sum();
        let s2: usize = nums2.iter().map(|&x| x as usize).sum();
        let total = s1 + s2;
        let mut prev = vec![0i64; total + 1];
        let mut ans = 0i64;
        for (&a, &b) in nums1.iter().zip(&nums2) {
            let a = a as usize;
            let b = b as usize;
            let mut curr = vec![0i64; total + 1];
            curr[a + s2] += 1;
            curr[s2 - b] += 1;
            for j in 0..=total {
                if j >= a {
                    curr[j] = (curr[j] + prev[j - a]) % MOD;
                }
                if j + b <= total {
                    curr[j] = (curr[j] + prev[j + b]) % MOD;
                }
            }
            ans = (ans + curr[s2]) % MOD;
            prev = curr;
        }
        ans as i32
    }
}
