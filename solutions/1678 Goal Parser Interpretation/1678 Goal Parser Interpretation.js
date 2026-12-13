/**
 * @desc see:https://leetcode.com/problems/goal-parser-interpretation/description/
 */

/**
 * @param {string} command
 * @return {string}
 */
function interpret(command) {
    return command.replace(/\(\)/g, 'o').replace(/\(al\)/g, 'al');
}
