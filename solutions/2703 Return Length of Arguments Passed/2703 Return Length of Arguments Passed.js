/**
 * @desc see:https://leetcode.com/problems/return-length-of-arguments-passed/description/
 */

/**
 * @param {...(null|boolean|number|string|Array|Object)} args
 * @return {number}
 */
function argumentsLength(...args) {
    return args.length;
}
