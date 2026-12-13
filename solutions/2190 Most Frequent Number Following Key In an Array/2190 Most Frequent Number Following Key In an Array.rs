// @desc see:https://leetcode.com/problems/most-frequent-number-following-key-in-an-array/description/

impl Solution {
    pub fn most_frequent(nums: Vec<i32>, key: i32) -> i32 {
        let mut counts = [0_u16; 1000];
        let mut prev = 0;

        for num in nums {
            if prev == key {
                counts[num.cast_unsigned() as usize - 1] += 1;
            }

            prev = num;
        }

        (1..).zip(&counts).max_by_key(|&(_, &count)| count).unwrap().0
    }
}
