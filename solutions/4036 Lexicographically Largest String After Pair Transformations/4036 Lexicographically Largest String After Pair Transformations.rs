// @desc see:https://leetcode.com/problems/lexicographically-largest-string-after-pair-transformations/description/

impl Solution {
    pub fn largest_string(nums: Vec<i32>) -> Vec<String> {
        let mut ans = Vec::with_capacity(nums.len());
        for mut x in nums {
            let mut s = Vec::new();
            for j in (0..26).rev() {
                let t = x >> j;
                for _ in 0..t {
                    s.push(b'a' + j as u8);
                }
                x &= (1 << j) - 1;
            }
            ans.push(String::from_utf8(s).unwrap());
        }
        ans
    }
}
