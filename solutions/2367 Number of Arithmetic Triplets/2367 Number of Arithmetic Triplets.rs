// @desc see:https://leetcode.com/problems/number-of-arithmetic-triplets/description/

impl Solution {
    pub fn arithmetic_triplets(nums: Vec<i32>, diff: i32) -> i32 {
        let double_diff = diff + diff;
        let mut seen = [false; 201];
        let mut result = 0;

        for num in nums {
            seen[num.cast_unsigned() as usize] = true;

            result += i32::from(
                seen.get((num - double_diff) as usize)
                    .is_some_and(|&first| first && seen[(num - diff) as usize]),
            );
        }

        result
    }
}
