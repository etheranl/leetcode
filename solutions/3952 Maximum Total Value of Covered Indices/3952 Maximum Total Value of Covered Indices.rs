// @desc see:https://leetcode.com/problems/maximum-total-value-of-covered-indices/description/

impl Solution {
    pub fn max_total(nums: Vec<i32>, s: String) -> i64 {
        let bytes = s.as_bytes();
        let n = nums.len();
        let mut result = 0i64;
        let mut i = 0;
        while i < n {
            if bytes[i] == b'0' {
                i += 1;
                continue;
            }
            let mut mn = if i > 0 { nums[i - 1] as i64 } else { 0 };
            result += mn;
            let mut j = i;
            while j < n && bytes[j] == b'1' {
                let v = nums[j] as i64;
                result += v;
                mn = mn.min(v);
                j += 1;
            }
            result -= mn;
            i = j;
        }
        result
    }
}
