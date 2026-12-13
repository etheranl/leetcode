// @desc see:https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-iii/description/

impl Solution {
    pub fn find_disappeared_numbers(mut nums: Vec<i32>, lower: i32, upper: i32) -> Vec<Vec<i32>> {
        nums.sort_unstable();
        let l = nums.partition_point(|&x| x < lower);
        let r = nums.partition_point(|&x| x <= upper);
        let mut ans = Vec::new();
        let mut pre = lower as i64;

        for &cur in &nums[l..r] {
            let cur = cur as i64;
            if pre < cur {
                ans.push(vec![pre as i32, (cur - 1) as i32]);
            }
            pre = cur + 1;
        }
        if pre <= upper as i64 {
            ans.push(vec![pre as i32, upper]);
        }

        ans
    }
}
