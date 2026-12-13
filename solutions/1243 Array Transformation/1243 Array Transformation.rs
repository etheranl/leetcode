// @desc see:https://leetcode.com/problems/array-transformation/description/

impl Solution {
    pub fn transform_array(mut array: Vec<i32>) -> Vec<i32> {
        let n = array.len();
        let mut temp = vec![0; n];
        loop {
            if Self::next(&mut array, &mut temp, n) {
                break;
            }
        }
        array
    }
    fn next(arr: &mut Vec<i32>, temp: &mut Vec<i32>, n: usize) -> bool {
        for i in 1..n - 1 {
            temp[i] = arr[i];
            if arr[i] > arr[i - 1] && arr[i] > arr[i + 1] {
                temp[i] -= 1;
            }
            if arr[i] < arr[i - 1] && arr[i] < arr[i + 1] {
                temp[i] += 1;
            }
        }
        let mut res = true;
        for i in 1..n - 1 {
            if arr[i] != temp[i] {
                res = false;
                arr[i] = temp[i];
            }
        }
        res
    }
}
