// @desc see:https://leetcode.com/problems/once-twice/description/

impl Solution {
    pub fn once_twice(nums: Vec<i32>) -> Vec<i32> {
        let mut dp0 = !0i32;
        let mut dp1 = 0i32;
        let mut dp2 = 0i32;
        for &x in &nums {
            let n0 = (x & dp2) | (!x & dp0);
            let n1 = (x & dp0) | (!x & dp1);
            let n2 = (x & dp1) | (!x & dp2);
            dp0 = n0;
            dp1 = n1;
            dp2 = n2;
        }

        let mut b0 = !0i32;
        let mut b1 = 0i32;
        let mut b2 = 0i32;
        for &x in &nums {
            if (!x & dp1) != 0 || (x & dp2) != 0 {
                continue;
            }
            let n0 = (x & b2) | (!x & b0);
            let n1 = (x & b0) | (!x & b1);
            let n2 = (x & b1) | (!x & b2);
            b0 = n0;
            b1 = n1;
            b2 = n2;
        }

        vec![b1, (b1 ^ dp1) | dp2]
    }
}
