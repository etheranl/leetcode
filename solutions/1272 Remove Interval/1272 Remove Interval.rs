// @desc see:https://leetcode.com/problems/remove-interval/description/

impl Solution {
    pub fn remove_interval(intervals: Vec<Vec<i32>>, to_be_removed: Vec<i32>) -> Vec<Vec<i32>> {
        let l = to_be_removed[0];
        let r = to_be_removed[1];
        let mut res = vec![];
        for interval in intervals {
            if interval[1] < l || interval[0] > r {
                res.push(interval);
            } else {
                if interval[0] < l {
                    res.push(vec![interval[0], l.min(interval[1])]);
                }
                if interval[1] > r {
                    res.push(vec![r.max(interval[0]), interval[1]]);
                }
            }
        }
        res
    }
}
