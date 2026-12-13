// @desc see:https://leetcode.com/problems/goal-parser-interpretation/description/

func interpret(command string) string {
	command = strings.ReplaceAll(command, "()", "o")
	command = strings.ReplaceAll(command, "(al)", "al")
	return command
}
