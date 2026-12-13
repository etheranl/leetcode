// @desc see:https://leetcode.com/problems/rotate-non-negative-elements/description/

impl Solution {
    pub fn rotate_elements(mut nums: Vec<i32>, k: i32) -> Vec<i32> {
        let mut t: Vec<i32> = nums.iter().copied().filter(|&x| x >= 0).collect();
        let m = t.len();
        if m == 0 {
            return nums;
        }
        let shift = (k as i64).rem_euclid(m as i64) as usize;
        t.rotate_left(shift);
        let mut j = 0;
        for x in nums.iter_mut() {
            if *x >= 0 {
                *x = t[j];
                j += 1;
            }
        }
        nums
    }
}
