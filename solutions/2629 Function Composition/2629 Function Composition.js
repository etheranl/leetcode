/**
 * @desc see:https://leetcode.com/problems/function-composition/description/
 */

/**
 * @param {Function[]} functions
 * @return {Function}
 */
function compose(functions) {
    return function(x) {
        return functions.reduceRight((acc, fn)=>fn(acc), x);
    };
}
