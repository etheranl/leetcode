// @desc see:https://leetcode.com/problems/minimum-unlocked-indices-to-sort-nums/description/

impl Solution {
    pub fn min_unlocked_indices(nums: Vec<i32>, locked: Vec<i32>) -> i32 {
        let n = nums.len() as isize;
        let (mut first2, mut first3) = (n, n);
        let (mut last1, mut last2) = (-1isize, -1isize);

        for (i, &x) in nums.iter().enumerate() {
            let idx = i as isize;
            if x == 1 {
                last1 = idx;
            } else if x == 2 {
                first2 = first2.min(idx);
                last2 = idx;
            } else {
                first3 = first3.min(idx);
            }
        }

        if first3 < last1 {
            return -1;
        }

        let mut ans = 0i32;
        for (i, &st) in locked.iter().enumerate() {
            let idx = i as isize;
            if st == 1 && ((first2 <= idx && idx < last1) || (first3 <= idx && idx < last2)) {
                ans += 1;
            }
        }
        ans
    }
}
