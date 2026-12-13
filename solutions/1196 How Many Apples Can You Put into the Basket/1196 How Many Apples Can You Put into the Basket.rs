// @desc see:https://leetcode.com/problems/how-many-apples-can-you-put-into-the-basket/description/

impl Solution {
    pub fn max_number_of_apples(mut arr: Vec<i32>) -> i32 {
        arr.sort_unstable();
        let n = arr.len();
        let mut sum = 0;
        for i in 0..n {
            sum += arr[i];
            if sum > 5000 {
                return i as i32;
            }
        }
        n as i32
    }
}
