// @desc see:https://leetcode.com/problems/smallest-missing-multiple-of-k/description/

impl Solution {
    pub fn missing_multiple(nums: Vec<i32>, k: i32) -> i32 {
        let k = k.cast_unsigned() as usize;
        let mut exists = [false; 201];

        for num in nums {
            exists[num.cast_unsigned() as usize] = true;
        }

        let mut candidate = k;

        while matches!(exists.get(candidate), Some(true)) {
            candidate += k;
        }

        candidate as _
    }
}
