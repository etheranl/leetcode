/**
 * @desc see:https://leetcode.com/problems/curry/description/
 */

function curry(fn) {
    return function curried(...args) {
        if (args.length >= fn.length) {
            return fn(...args);
        }
        return (...nextArgs)=>curried(...args, ...nextArgs);
    };
}
