/**
 * @desc see:https://leetcode.com/problems/number-of-senior-citizens/description/
 */

/**
 * @param {string[]} details
 * @return {number}
 */
function countSeniors(details) {
    return details.filter((x)=>+x.slice(11, 13) > 60).length;
}
