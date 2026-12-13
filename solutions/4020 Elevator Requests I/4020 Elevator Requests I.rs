// @desc see:https://leetcode.com/problems/elevator-requests-i/description/

impl Solution {
    pub fn elevator_requests(n: i32, requests: Vec<i32>) -> i32 {
        _ = n;

        let mut result = 0;
        let mut prev = 0;

        for request in requests {
            result += request.abs_diff(prev);
            prev = request;
        }

        result.cast_signed()
    }
}
