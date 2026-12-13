// @desc see:https://leetcode.com/problems/verify-preorder-serialization-of-a-binary-tree/description/

impl Solution {
    pub fn is_valid_serialization(preorder: String) -> bool {
        let mut stack = 1;

        for node in preorder.split(',') {
            if stack == 0 {
                return false;
            } else if node == "#" {
                stack -= 1;
            } else {
                stack += 1;
            }
        }

        stack == 0
    }
}
