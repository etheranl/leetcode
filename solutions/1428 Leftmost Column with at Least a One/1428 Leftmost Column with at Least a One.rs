// @desc see:https://leetcode.com/problems/leftmost-column-with-at-least-a-one/description/

pub struct BinaryMatrix;
impl BinaryMatrix {
    pub fn get(&self, _row: i32, _col: i32) -> i32 {
        0
    }
    pub fn dimensions(&self) -> Vec<i32> {
        vec![0, 0]
    }
}

impl Solution {
    pub fn left_most_column_with_one(binary_matrix: &BinaryMatrix) -> i32 {
        let dims = binary_matrix.dimensions();
        let m = dims[0] as usize;
        let n = dims[1] as usize;
        let mut ans = n;

        for i in 0..m {
            let (mut l, mut r) = (0, n);
            while l < r {
                let mid = (l + r) / 2;
                if binary_matrix.get(i as i32, mid as i32) == 1 {
                    r = mid;
                } else {
                    l = mid + 1;
                }
            }
            ans = ans.min(l);
        }

        if ans >= n { -1 } else { ans as i32 }
    }
}
