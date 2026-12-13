// @desc see:https://leetcode.com/problems/find-smallest-common-element-in-all-rows/description/

impl Solution {
    pub fn smallest_common_element(mat: Vec<Vec<i32>>) -> i32 {
        let mut count: Vec<usize> = vec![0; 10001];
        let n = mat.len();
        let m = mat[0].len();
        for i in 0..n {
            for j in 0..m {
                count[mat[i][j] as usize] += 1;
            }
        }
        for j in 0..m {
            let x = mat[0][j];
            if count[x as usize] == n {
                return x;
            }
        }
        -1
    }
}
