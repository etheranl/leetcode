// @desc see:https://leetcode.com/problems/nested-list-weight-sum-ii/description/

impl Solution {
    pub fn depth_sum_inverse(nested_list: Vec<NestedInteger>) -> i32 {
        use NestedInteger::*;
        let mut weighted = 0;
        let mut unweighted = 0;
        let mut v: Vec<NestedInteger> = nested_list;
        while !v.is_empty() {
            let mut u: Vec<NestedInteger> = vec![];
            for n in v.into_iter() {
                match n {
                    Int(x) => unweighted += x,
                    List(v) => {
                        for x in v.into_iter() {
                            u.push(x);
                        }
                    }
                }
            }
            weighted += unweighted;
            v = u;
        }
        weighted
    }
}
