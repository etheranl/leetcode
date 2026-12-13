// @desc see:https://leetcode.com/problems/find-the-smallest-balanced-index/description/

impl Solution {
    pub fn smallest_balanced_index(nums: Vec<i32>) -> i32 {
        let mut s: i64 = nums.iter().map(|&x| x as i64).sum();
        let mut p: i64 = 1;
        for (i, &x) in nums.iter().enumerate().rev() {
            let x = x as i64;
            s -= x;
            if s == p {
                return i as i32;
            }
            match p.checked_mul(x) {
                Some(np) => {
                    p = np;
                    if p >= s {
                        break;
                    }
                }
                None => break,
            }
        }
        -1
    }
}
