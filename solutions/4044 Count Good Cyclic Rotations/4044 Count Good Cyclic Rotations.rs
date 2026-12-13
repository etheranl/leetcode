// @desc see:https://leetcode.com/problems/count-good-cyclic-rotations/description/

impl Solution {
    pub fn count_good_rotations(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let m = n / 2;
        let mut l: i64 = nums[..m].iter().map(|&x| x as i64).sum();
        let mut r: i64 = nums[m..].iter().map(|&x| x as i64).sum();

        let mut ans = if l > r { 1 } else { 0 };
        for i in 0..n - 1 {
            let out_left = nums[i] as i64;
            let into_left = nums[(i + m) % n] as i64;
            l -= out_left;
            r += out_left;
            l += into_left;
            r -= into_left;
            if l > r {
                ans += 1;
            }
        }
        ans
    }
}
