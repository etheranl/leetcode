// @desc see:https://leetcode.com/problems/number-of-unique-xor-triplets-ii/description/

impl Solution {
    pub fn unique_xor_triplets(nums: Vec<i32>) -> i32 {
        let max_v = *nums.iter().max().unwrap_or(&0) as usize;
        let mx = (max_v + 1).next_power_of_two();

        let mut st = vec![false; mx];
        for &a in &nums {
            for &b in &nums {
                st[(a ^ b) as usize] = true;
            }
        }

        let mut s = vec![0i32; mx];
        for ab in 0..mx {
            if st[ab] {
                for &c in &nums {
                    s[ab ^ (c as usize)] = 1;
                }
            }
        }

        s.into_iter().sum()
    }
}
