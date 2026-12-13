// @desc see:https://leetcode.com/problems/maximum-sum-of-alternating-subsequence-with-distance-at-least-k/description/

impl Solution {
    pub fn max_alternating_sum(nums: Vec<i32>, k: i32) -> i64 {
        fn update(bit: &mut [i64], mut i: usize, val: i64) {
            while i < bit.len() {
                if val > bit[i] {
                    bit[i] = val;
                }
                i += i & i.wrapping_neg();
            }
        }

        fn query(bit: &[i64], mut i: usize) -> i64 {
            let mut res = 0_i64;
            while i > 0 {
                if bit[i] > res {
                    res = bit[i];
                }
                i &= i - 1;
            }
            res
        }

        let mut sorted = nums.clone();
        sorted.sort_unstable();
        sorted.dedup();
        let m = sorted.len();

        let mut bit0 = vec![0_i64; m + 1];
        let mut bit1 = vec![0_i64; m + 1];
        let n = nums.len();
        let k = k as usize;
        let mut f = vec![[0_i64; 2]; n];
        let mut ans = 0_i64;

        for i in 0..n {
            if i >= k {
                let r = sorted.binary_search(&nums[i - k]).unwrap() + 1;
                update(&mut bit0, r, f[i - k][0]);
                update(&mut bit1, m + 1 - r, f[i - k][1]);
            }
            let x = nums[i];
            let r = sorted.binary_search(&x).unwrap() + 1;
            f[i][0] = x as i64 + query(&bit1, m - r);
            f[i][1] = x as i64 + query(&bit0, r - 1);
            ans = ans.max(f[i][0]).max(f[i][1]);
        }
        ans
    }
}
