// @desc see:https://leetcode.com/problems/minimum-swaps-to-group-all-1s-together/description/

impl Solution {
    pub fn min_swaps(data: Vec<i32>) -> i32 {
        let n = data.len();
        let m = data.iter().sum::<i32>() as usize;
        let mut sum = 0;
        let mut max_sum = 0;
        for i in 0..n {
            sum += data[i];
            if i >= m {
                sum -= data[i - m];
            }
            max_sum = max_sum.max(sum);
        }

        m as i32 - max_sum
    }
}
