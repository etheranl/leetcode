// @desc see:https://leetcode.com/problems/binary-searchable-numbers-in-an-unsorted-array/description/

impl Solution {
    pub fn binary_searchable_numbers(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut ok = vec![true; n];
        let mut mx = i32::MIN;
        for (i, &x) in nums.iter().enumerate() {
            if x < mx {
                ok[i] = false;
            } else {
                mx = x;
            }
        }
        let mut mi = i32::MAX;
        let mut ans = 0;
        for i in (0..n).rev() {
            if nums[i] > mi {
                ok[i] = false;
            } else {
                mi = nums[i];
            }
            if ok[i] {
                ans += 1;
            }
        }
        ans
    }
}
