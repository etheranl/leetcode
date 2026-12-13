// @desc see:https://leetcode.com/problems/minimum-swaps-to-avoid-forbidden-values/description/

impl Solution {
    pub fn min_swaps(nums: Vec<i32>, forbidden: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut m = -1i32;
        let mut vote = 0i32;
        for i in 0..n {
            if nums[i] != forbidden[i] {
                continue;
            }
            if vote == 0 {
                m = nums[i];
            }
            vote += if nums[i] == m { 1 } else { -1 };
        }

        let (mut cnt, mut cnt_m, mut bal) = (0i32, 0i32, 0i32);
        for i in 0..n {
            if nums[i] != forbidden[i] {
                if nums[i] != m && forbidden[i] != m {
                    bal += 1;
                }
            } else {
                cnt += 1;
                if nums[i] != m {
                    bal += 1;
                } else {
                    bal -= 1;
                    cnt_m += 1;
                }
            }
        }

        if bal >= 0 {
            cnt_m.max((cnt + 1) >> 1)
        } else {
            -1
        }
    }
}
