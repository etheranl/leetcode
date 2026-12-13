// @desc see:https://leetcode.com/problems/maximum-xor-of-subsequences/description/

impl Solution {
    pub fn max_xor_subsequences(nums: Vec<i32>) -> i32 {
        let u = *nums.iter().max().unwrap_or(&0) as u32;
        let m = (32 - u.leading_zeros()) as usize;
        let mut b = vec![0i32; m];

        for &mut_x in &nums {
            let mut x = mut_x;
            for i in (0..m).rev() {
                if (x >> i) == 0 {
                    continue;
                }
                if b[i] == 0 {
                    b[i] = x;
                    break;
                }
                x ^= b[i];
            }
        }

        let mut res = 0i32;
        for &v in b.iter().rev() {
            res = res.max(res ^ v);
        }
        res
    }
}
