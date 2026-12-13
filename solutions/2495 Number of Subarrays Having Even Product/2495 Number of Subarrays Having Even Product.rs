// @desc see:https://leetcode.com/problems/number-of-subarrays-having-even-product/description/

impl Solution {
    pub fn even_product(nums: Vec<i32>) -> i64 {
        let mut ans = 0i64;
        let mut last = -1i64;
        for (i, &v) in nums.iter().enumerate() {
            if v % 2 == 0 {
                last = i as i64;
            }
            ans += last + 1;
        }
        ans
    }
}
