// @desc see:https://leetcode.com/problems/goal-parser-interpretation/description/

impl Solution {
    pub fn interpret(command: String) -> String {
        command.replace("()", "o").replace("(al)", "al")
    }
}
