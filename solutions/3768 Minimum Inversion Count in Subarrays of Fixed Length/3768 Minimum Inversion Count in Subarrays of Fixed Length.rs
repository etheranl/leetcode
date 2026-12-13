// @desc see:https://leetcode.com/problems/minimum-inversion-count-in-subarrays-of-fixed-length/description/

impl Solution {
    pub fn min_inversion_count(nums: Vec<i32>, k: i32) -> i64 {
        let mut sorted = nums.clone();
        sorted.sort_unstable();
        sorted.dedup();
        let comp: Vec<usize> = nums
            .iter()
            .map(|x| sorted.binary_search(x).unwrap() + 1)
            .collect();

        let m = sorted.len();
        let mut bit = vec![0i64; m + 1];
        let add = |bit: &mut [i64], mut i: usize, val: i64| {
            while i < bit.len() {
                bit[i] += val;
                i += i & i.wrapping_neg();
            }
        };
        let pre = |bit: &[i64], mut i: usize| -> i64 {
            let mut res = 0i64;
            while i > 0 {
                res += bit[i];
                i &= i - 1;
            }
            res
        };

        let k = k as usize;
        let mut inv = 0i64;
        let mut ans = i64::MAX;
        for (i, &in_v) in comp.iter().enumerate() {
            add(&mut bit, in_v, 1);
            inv += (i + 1).min(k) as i64 - pre(&bit, in_v);
            if i + 1 < k {
                continue;
            }
            ans = ans.min(inv);
            if ans == 0 {
                break;
            }
            let out = comp[i + 1 - k];
            inv -= pre(&bit, out - 1);
            add(&mut bit, out, -1);
        }
        ans
    }
}
