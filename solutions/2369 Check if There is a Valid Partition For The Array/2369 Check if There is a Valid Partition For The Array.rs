// @desc see:https://leetcode.com/problems/check-if-there-is-a-valid-partition-for-the-array/description/

impl Solution {
    pub fn valid_partition(nums: Vec<i32>) -> bool {
        let mut cache = (false, false, true);
        let mut prev = (0, 0);

        for num in nums {
            cache = (
                cache.1,
                cache.2,
                (cache.1 && prev.1 == num)
                    || (cache.0
                        && ((prev.0 == prev.1 && prev.1 == num) || (prev.0 + 1 == prev.1 && prev.1 + 1 == num))),
            );

            prev = (prev.1, num);
        }

        cache.2
    }
}
