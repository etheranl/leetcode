// @desc see:https://leetcode.com/problems/constructing-two-increasing-arrays/description/

impl Solution {
    pub fn min_largest(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let m = nums1.len();
        let n = nums2.len();
        let mut f = vec![vec![0; n + 1]; m + 1];
        let nxt = |x: i32, y: i32| if (x & 1) ^ y == 1 { x + 1 } else { x + 2 };

        for i in 1..=m {
            f[i][0] = nxt(f[i - 1][0], nums1[i - 1]);
        }
        for j in 1..=n {
            f[0][j] = nxt(f[0][j - 1], nums2[j - 1]);
        }
        for i in 1..=m {
            for j in 1..=n {
                let x = nxt(f[i - 1][j], nums1[i - 1]);
                let y = nxt(f[i][j - 1], nums2[j - 1]);
                f[i][j] = x.min(y);
            }
        }
        f[m][n]
    }
}
