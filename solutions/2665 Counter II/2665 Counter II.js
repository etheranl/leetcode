/**
 * @desc see:https://leetcode.com/problems/counter-ii/description/
 */

/**
 * @param {integer} init
 * @return { increment: Function, decrement: Function, reset: Function }
 */
function createCounter(init) {
    let val = init;
    return {
        increment () {
            return ++val;
        },
        decrement () {
            return --val;
        },
        reset () {
            return val = init;
        }
    };
}
