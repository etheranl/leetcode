// @desc see:https://leetcode.com/problems/frog-jump-ii/description/

impl Solution {
    pub fn max_jump(stones: Vec<i32>) -> i32 {
        let mut iter = stones.iter().copied();
        let mut prev_forward = iter.next().unwrap();
        let mut prev_backward = prev_forward;
        let mut result = 0;

        while let Some(forward) = iter.next() {
            result = result.max(forward - prev_forward);
            prev_forward = forward;

            if let Some(backward) = iter.next() {
                result = result.max(backward - prev_backward);
                prev_backward = backward;
            } else {
                break;
            }
        }

        result
    }
}
