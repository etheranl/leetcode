// @desc see:https://leetcode.com/problems/count-elements-with-at-least-k-greater-values/description/

impl Solution {
    pub fn count_elements(nums: Vec<i32>, k: i32) -> i32 {
        let mut nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let k = k.cast_unsigned() as usize;
        let n = nums.len();

        (if k == 0 {
            n
        } else {
            let (left, &mut middle, _) = nums.select_nth_unstable(n - k);

            left.iter().rposition(|&x| x != middle).map_or(0, |i| i + 1)
        }) as _
    }
}
