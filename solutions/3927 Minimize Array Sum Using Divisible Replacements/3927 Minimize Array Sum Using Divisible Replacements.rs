// @desc see:https://leetcode.com/problems/minimize-array-sum-using-divisible-replacements/description/

impl Solution {
    pub fn min_array_sum(nums: Vec<i32>) -> i64 {
        let mx = nums.iter().copied().max().unwrap_or(0) as usize;
        let mut lookup = vec![0i32; mx + 1];
        for &x in &nums {
            lookup[x as usize] = x;
        }
        for i in 1..=mx {
            if lookup[i] != i as i32 {
                continue;
            }
            for j in (i + i..=mx).step_by(i) {
                if lookup[j] == j as i32 {
                    lookup[j] = i as i32;
                }
            }
        }
        nums.iter().map(|&x| lookup[x as usize] as i64).sum()
    }
}
